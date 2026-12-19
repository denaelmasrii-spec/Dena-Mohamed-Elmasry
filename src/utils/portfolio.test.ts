import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildPath,
  filterProjects,
  getFeaturedProjects,
  getFilterCounts,
  getNextProject,
  getProjectBySlug,
  getVisibleWidgetsForRole,
  parseRoute,
  portfolioData,
} from './portfolio';
import {
  computePixelGridDimensions,
  computeTextMaskAttenuation,
  createPixelNodes,
  getRoleRowIndex,
  MAX_PIXEL_COUNT,
} from './pixelField';
import { getCaseStudyContent } from '../data/translations';
import {
  getFinalMediaGallery,
  getMediaSlot,
  getProjectMedia,
  mediaManifest,
} from '../data/media';
import { buildResponsiveSrcSet, hasProjectMediaFile } from './mediaAvailability';
import {
  clampPointerToBounds,
  computeWireframeParallax,
  getHeroNodeToneColor,
  HERO_BACKDROP_NODES,
  HERO_GRID_CELL_PX,
  HERO_GRID_DRIFT_DURATION_SEC,
  HERO_MONOCHROME_RADIAL_GRADIENT,
  isStrictMonochromeHex,
  normalizePointerOffset,
} from './heroMotion';
import {
  computeArchiveProgressCount,
  computeFilterScrollTargetY,
  computeSectionScrollProgress,
  formatArchiveProgressLabel,
} from './moreWorkProgress';
import {
  computeCountUpValue,
  cubicBezierEaseOut,
  formatAnimatedGlanceNumber,
  GLANCE_COUNT_DURATION_MS,
  GLANCE_STAGGER_MS,
  parseGlanceValue,
} from './glanceAnimation';

test('portfolio contains exactly 16 projects and 3 exact featured projects', () => {
  assert.equal(portfolioData.projects.length, 16);
  const featured = getFeaturedProjects();
  assert.deepEqual(
    featured.map((p) => p.slug),
    ['mini-market', '3keys', 'wessam']
  );
});

test('filterProjects accurately filters by each category and getFilterCounts matches', () => {
  const all = filterProjects(portfolioData.projects, 'all');
  assert.equal(all.length, 16);

  const platforms = filterProjects(portfolioData.projects, 'platforms');
  assert.ok(platforms.every((p) => p.category.includes('platforms')));
  assert.equal(platforms.length, 8);

  const mobile = filterProjects(portfolioData.projects, 'mobile');
  assert.ok(mobile.every((p) => p.category.includes('mobile')));
  assert.equal(mobile.length, 8);

  const websites = filterProjects(portfolioData.projects, 'websites');
  assert.ok(websites.every((p) => p.category.includes('websites')));
  assert.equal(websites.length, 6);

  const research = filterProjects(portfolioData.projects, 'research');
  assert.deepEqual(
    research.map((p) => p.slug),
    ['smart-shopping', 'banque-misr']
  );

  assert.deepEqual(getFilterCounts(), {
    all: 16,
    platforms: 8,
    mobile: 8,
    websites: 6,
    research: 2,
  });
});

test('getVisibleWidgetsForRole returns accurate permission matrix slices', () => {
  assert.deepEqual(getVisibleWidgetsForRole('admin'), [
    'orders',
    'users',
    'reports',
    'billing',
    'settings',
  ]);
  assert.deepEqual(getVisibleWidgetsForRole('owner'), ['orders', 'reports', 'billing']);
  assert.deepEqual(getVisibleWidgetsForRole('head'), ['orders', 'reports']);
});

test('parseRoute and buildPath handle EN/AR and case study slugs cleanly', () => {
  assert.deepEqual(parseRoute('/', 'en'), { view: 'home', locale: 'en' });
  assert.deepEqual(parseRoute('/ar', 'en'), { view: 'home', locale: 'ar' });
  assert.deepEqual(parseRoute('/work/3keys', 'en'), {
    view: 'case-study',
    slug: '3keys',
    locale: 'en',
  });
  assert.deepEqual(parseRoute('/ar/work/mini-market', 'en'), {
    view: 'case-study',
    slug: 'mini-market',
    locale: 'ar',
  });

  assert.equal(buildPath({ view: 'home', locale: 'en' }), '/');
  assert.equal(buildPath({ view: 'home', locale: 'ar' }), '/ar');
  assert.equal(
    buildPath({ view: 'case-study', slug: 'wessam', locale: 'en' }),
    '/work/wessam'
  );
  assert.equal(
    buildPath({ view: 'case-study', slug: 'wessam', locale: 'ar' }),
    '/ar/work/wessam'
  );
});

test('getNextProject wraps cleanly around the 16-project list', () => {
  const last = portfolioData.projects[portfolioData.projects.length - 1];
  assert.equal(last.slug, 'banque-misr');
  const next = getNextProject(last.slug);
  assert.equal(next.slug, 'mini-market');
  assert.equal(getProjectBySlug('mini-market')?.title, 'Mini Market');
});

test('case studies never contain invented placeholder metrics (60%, 95%, 3x)', () => {
  for (const project of portfolioData.projects) {
    const cs = getCaseStudyContent(project);
    const serialized = JSON.stringify(cs);
    assert.equal(cs.hasPerformanceMetrics, false);
    assert.equal(serialized.includes('60%'), false);
    assert.equal(serialized.includes('95%'), false);
    assert.equal(serialized.includes('3x'), false);
  }
});

test('pixelField respects desktop/mobile cell sizes, 4000 particle cap, text mask, and role mapping', () => {
  const desktop = computePixelGridDimensions(1440, 620);
  assert.ok(desktop.cellSize >= 12 && desktop.cellSize <= 16);
  assert.ok(desktop.count <= MAX_PIXEL_COUNT);

  const huge = computePixelGridDimensions(3840, 2160);
  assert.ok(huge.count <= MAX_PIXEL_COUNT);

  const mobile = computePixelGridDimensions(390, 780);
  assert.ok(mobile.cellSize >= 18 && mobile.cellSize <= 22);
  assert.ok(mobile.count <= MAX_PIXEL_COUNT);

  const { nodes } = createPixelNodes(
    1200,
    600,
    portfolioData.hero.diagram.roles,
    portfolioData.hero.diagram.widgets
  );
  assert.ok(nodes.length > 0 && nodes.length <= MAX_PIXEL_COUNT);
  assert.equal(getRoleRowIndex(portfolioData.hero.diagram.roles, 'admin'), 0);
  assert.equal(getRoleRowIndex(portfolioData.hero.diagram.roles, 'owner'), 1);
  assert.equal(getRoleRowIndex(portfolioData.hero.diagram.roles, 'head'), 2);
  assert.equal(getRoleRowIndex(portfolioData.hero.diagram.roles, null), -1);

  const mask = { left: 40, top: 40, right: 400, bottom: 260 };
  assert.equal(computeTextMaskAttenuation(120, 120, mask), 0);
  assert.equal(computeTextMaskAttenuation(600, 400, mask), 1);
});

test('mediaManifest covers all 16 projects with valid paths, dimensions, and bilingual metadata', () => {
  assert.equal(Object.keys(mediaManifest).length, 16);

  for (const project of portfolioData.projects) {
    const items = getProjectMedia(project.slug);
    assert.ok(items.length >= 7, `Expected media slots for ${project.slug}`);
    assert.ok(getMediaSlot(project.slug, 'hero'), `Expected hero slot for ${project.slug}`);
    assert.ok(getFinalMediaGallery(project.slug).length >= 3, `Expected final gallery for ${project.slug}`);

    for (const item of items) {
      assert.equal(item.src, `/projects/${project.slug}/${item.slot}.webp`);
      assert.ok(item.width > 0 && item.height > 0);
      assert.ok(item.alt.en.trim().length > 0 && item.alt.ar.trim().length > 0);
      assert.ok(item.caption.en.trim().length > 0 && item.caption.ar.trim().length > 0);
      if (item.decisionLabel) {
        assert.ok(item.decisionLabel.en.trim().length > 0 && item.decisionLabel.ar.trim().length > 0);
      }
      const serialized = JSON.stringify(item);
      assert.equal(serialized.includes('60%'), false);
      assert.equal(serialized.includes('95%'), false);
      assert.equal(serialized.includes('3x'), false);
    }
  }
});

test('explicit shot lists match Prompt 2 specification for 3keys, mixed-miles, and mini-market', () => {
  assert.deepEqual(
    getProjectMedia('3keys').map((m) => m.slot),
    [
      'hero',
      'decision-1',
      'decision-2',
      'decision-3',
      'flow',
      'system',
      'final-1',
      'final-2',
      'final-3',
      'final-4',
      'final-5',
      'final-6',
    ]
  );
  assert.equal(getMediaSlot('3keys', 'decision-1')?.decisionLabel?.en, 'One tap logs a lead');

  assert.deepEqual(
    getProjectMedia('mixed-miles').map((m) => m.slot),
    [
      'hero',
      'decision-1',
      'decision-2',
      'system',
      'final-1',
      'final-2',
      'final-3',
      'final-4',
      'final-5',
      'final-6',
    ]
  );

  assert.deepEqual(
    getProjectMedia('mini-market').map((m) => m.slot),
    [
      'hero',
      'before',
      'decision-1',
      'decision-3',
      'system',
      'final-1',
      'final-2',
      'final-3',
      'final-4',
      'final-5',
      'final-6',
    ]
  );
});

test('buildResponsiveSrcSet outputs 800w and 1600w descriptors cleanly without Vite globals', () => {
  assert.equal(hasProjectMediaFile('/projects/3keys/hero.webp'), false);
  assert.equal(
    buildResponsiveSrcSet('/projects/3keys/hero.webp'),
    '/projects/3keys/hero.webp 800w, /projects/3keys/hero.webp 1600w'
  );
});

test('heroMotion utilities clamp spotlight coordinates, compute parallax, and respect reduced motion', () => {
  assert.equal(HERO_GRID_CELL_PX, 24);
  assert.equal(HERO_GRID_DRIFT_DURATION_SEC, 20);
  assert.deepEqual(clampPointerToBounds(-20, 900, 1200, 600), { x: 0, y: 600 });
  assert.deepEqual(normalizePointerOffset(600, 300, 1200, 600), { x: 0, y: 0 });
  assert.deepEqual(normalizePointerOffset(1200, 0, 1200, 600), { x: 1, y: -1 });

  const activeParallax = computeWireframeParallax(1, -1, true, false);
  assert.deepEqual(activeParallax.desktop, { x: 4, y: -3 });
  assert.deepEqual(activeParallax.mobile, { x: 10, y: -8 });
  assert.deepEqual(activeParallax.vector, { x: 7, y: -5 });

  const reducedParallax = computeWireframeParallax(1, -1, true, true);
  assert.deepEqual(reducedParallax.desktop, { x: 0, y: 0 });
  assert.deepEqual(reducedParallax.mobile, { x: 0, y: 0 });
  assert.deepEqual(reducedParallax.vector, { x: 0, y: 0 });
});

test('hero monochrome backdrop uses strict B&W palette, silver-charcoal gradient, and staggered + / sparkle nodes', () => {
  assert.equal(
    HERO_MONOCHROME_RADIAL_GRADIENT,
    'radial-gradient(circle, rgba(13, 13, 15, 0.055) 0%, rgba(161, 161, 170, 0.03) 45%, transparent 75%)'
  );
  assert.equal(isStrictMonochromeHex('#0D0D0F'), true);
  assert.equal(isStrictMonochromeHex('#71717A'), true);
  assert.equal(isStrictMonochromeHex('#FFFFFF'), true);
  assert.equal(isStrictMonochromeHex('#38BDF8'), false);

  const plusNodes = HERO_BACKDROP_NODES.filter((n) => n.kind === 'plus');
  const sparkleNodes = HERO_BACKDROP_NODES.filter((n) => n.kind === 'sparkle');
  assert.ok(plusNodes.length >= 6);
  assert.ok(sparkleNodes.length >= 6);

  for (const node of HERO_BACKDROP_NODES) {
    assert.ok(node.xPct > 0 && node.xPct < 100);
    assert.ok(node.yPct > 0 && node.yPct < 100);
    assert.ok(node.durationSec >= 4 && node.durationSec <= 7);
    assert.ok(node.delaySec < 0);
    const hex = getHeroNodeToneColor(node.tone);
    assert.equal(isStrictMonochromeHex(hex), true);
  }
});

test('about.headline excludes location and ampersand, leadIntro uses first-person without ampersand, bio has no duplicate intro, and person.photo points to /dena.jpg', () => {
  assert.equal(portfolioData.about.headline.en, 'Senior Product Designer');
  assert.equal(portfolioData.about.headline.en.includes('&'), false);
  assert.equal(portfolioData.about.headline.ar, 'مصممة UX/UI ومنتجات رقمية');
  assert.equal(portfolioData.about.leadIntro.en.includes('&'), false);
  assert.equal(
    portfolioData.about.leadIntro.en,
    "I'm a Senior UX/UI and Product Designer based in Alexandria, Egypt, with 5 years of experience creating digital products across SaaS, B2B, and e-commerce. My work focuses on simplifying complex workflows, designing multi-role platforms, and building scalable design systems, with experience delivering bilingual Arabic and English experiences for the Saudi and MENA markets."
  );
  assert.equal(
    portfolioData.about.leadIntro.ar,
    'أنا مصممة UX/UI ومنتجات رقمية أولى مقيمة في الإسكندرية، مصر، بخبرة 5 سنوات في تصميم المنتجات الرقمية في مجالات SaaS وB2B والتجارة الإلكترونية. يركز عملي على تبسيط سير العمل المعقد، وتصميم المنصات متعددة الأدوار، وبناء أنظمة تصميم قابلة للتوسع، مع خبرة في تقديم تجارب ثنائية اللغة بالعربية والإنجليزية للأسواق السعودية ومنطقة الشرق الأوسط وشمال أفريقيا.'
  );
  assert.equal(portfolioData.about.bio.en.length, 3);
  assert.ok(portfolioData.about.bio.en[0].startsWith('My work ranges from'));
  assert.equal(portfolioData.person.photo, '/dena.jpg');
});

test('hero copy matches updated eyebrow, headline, full-name description, and availability', () => {
  const { hero } = portfolioData;
  assert.equal(hero.eyebrow.en, 'Senior UX/UI & Product Designer · Alexandria · Egypt');
  assert.equal(hero.eyebrow.en.includes(','), false);
  assert.equal(hero.eyebrow.ar, 'مصممة UX/UI ومنتجات رقمية · الإسكندرية · مصر');
  assert.equal(hero.eyebrow.ar.includes('،'), false);

  const activeHeadline = hero.headlineOptions[hero.headlineDefault];
  assert.equal(activeHeadline.en, 'Designing products where complexity feels simple.');

  assert.equal(
    hero.sub.en,
    "I'm Dena Elmasry, a Senior Product Designer focused on turning complex business requirements into meaningful digital experiences. With 5 years of experience across SaaS and B2B products, I bring together product thinking, UX strategy, and scalable UI systems to build solutions that work for both users and businesses."
  );
  assert.ok(hero.sub.en.includes('Dena Elmasry'));

  assert.equal(hero.openToWork.en, 'Open to full-time opportunities · Remote first');
});

test('person.cv and hero.buttons.secondary.target point to configured external CV link', () => {
  const cvUrl = 'https://drive.google.com/file/d/1qk5nKmjCWOCHn84xSRiZ29JJmS817OJ2/view?usp=sharing';
  assert.equal(portfolioData.person.cv, cvUrl);
  assert.equal(portfolioData.hero.buttons.secondary.target, cvUrl);
});

test('moreWorkProgress bounds section scroll progress, handles short filtered sections, and formats counters', () => {
  const params = {
    sectionTop: 2000,
    sectionHeight: 2900,
    viewportHeight: 900,
    navbarHeight: 64,
  };
  // Before reaching section top (start = 1936, end = 4000)
  assert.equal(computeSectionScrollProgress({ ...params, scrollY: 1500 }), 0);
  assert.equal(computeSectionScrollProgress({ ...params, scrollY: 1936 }), 0);
  // Mid-way through section
  const mid = computeSectionScrollProgress({ ...params, scrollY: 2968 });
  assert.ok(Math.abs(mid - 0.5) < 0.001);
  // At and past bottom
  assert.equal(computeSectionScrollProgress({ ...params, scrollY: 4000 }), 1);
  assert.equal(computeSectionScrollProgress({ ...params, scrollY: 5000 }), 1);

  // Short filtered section (e.g., 2 cards fitting inside viewport)
  const shortParams = {
    sectionTop: 2000,
    sectionHeight: 700,
    viewportHeight: 900,
    navbarHeight: 64,
  };
  assert.equal(computeSectionScrollProgress({ ...shortParams, scrollY: 1500 }), 0);
  assert.equal(computeSectionScrollProgress({ ...shortParams, scrollY: 1936 }), 1);
  assert.equal(computeSectionScrollProgress({ scrollY: 0, sectionTop: 0, sectionHeight: 0, viewportHeight: 900 }), 0);

  // Counter formatting
  assert.equal(computeArchiveProgressCount(0, 15, 3), 3);
  assert.equal(computeArchiveProgressCount(0.5, 15, 3), 9);
  assert.equal(computeArchiveProgressCount(1, 15, 3), 15);
  assert.equal(computeArchiveProgressCount(1, 2, 3), 2);
  assert.equal(formatArchiveProgressLabel(3, 15), '03 / 15');
  assert.equal(formatArchiveProgressLabel(15, 15), '15 / 15');

  // Filter scroll reset offset
  assert.equal(computeFilterScrollTargetY(2200, 64, 112, 24), 2000);
  assert.equal(computeFilterScrollTargetY(100, 64, 112, 24), 0);
});

test('glanceAnimation parses EN/AR metrics, evaluates ease-out curve, and formats digits accurately', () => {
  assert.equal(GLANCE_COUNT_DURATION_MS, 1200);
  assert.equal(GLANCE_STAGGER_MS, 90);

  assert.deepEqual(parseGlanceValue('5 years'), {
    kind: 'numeric',
    target: 5,
    suffix: ' years',
    useArabicIndic: false,
  });
  assert.deepEqual(parseGlanceValue('٥ سنوات'), {
    kind: 'numeric',
    target: 5,
    suffix: ' سنوات',
    useArabicIndic: true,
  });
  assert.deepEqual(parseGlanceValue('15'), {
    kind: 'numeric',
    target: 15,
    suffix: '',
    useArabicIndic: false,
  });
  assert.deepEqual(parseGlanceValue('١٥'), {
    kind: 'numeric',
    target: 15,
    suffix: '',
    useArabicIndic: true,
  });
  assert.deepEqual(parseGlanceValue('RTL + LTR'), {
    kind: 'split',
    left: 'RTL',
    separator: '+',
    right: 'LTR',
  });

  // Exponential ease-out cubic-bezier(0.16, 1, 0.3, 1) rises fast and settles smoothly
  assert.equal(cubicBezierEaseOut(0), 0);
  assert.ok(cubicBezierEaseOut(0.35) > 0.75);
  assert.equal(cubicBezierEaseOut(1), 1);

  assert.equal(computeCountUpValue(0, 1200, 15), 0);
  assert.ok(computeCountUpValue(600, 1200, 15) >= 12);
  assert.equal(computeCountUpValue(1200, 1200, 15), 15);
  assert.equal(computeCountUpValue(1500, 1200, 5), 5);

  assert.equal(formatAnimatedGlanceNumber(0, false), '0');
  assert.equal(formatAnimatedGlanceNumber(0, true), '٠');
  assert.equal(formatAnimatedGlanceNumber(15, true), '١٥');
});

test('all 15 projects define custom coverImage while preserving case study schematic hero slots', () => {
  const withCover = portfolioData.projects.filter((project) => Boolean(project.coverImage));
  assert.deepEqual(
    withCover.map((project) => project.slug),
    ['mini-market', '3keys', 'wessam', 'skills-bank', 'glimsy', 'vocacy', 'peip', 'qa3aa', 'mixed-miles', 'petarea', 'intelligencia', 'jeddahderm', 'logistics', 'smart-shopping', 'banque-misr']
  );
  assert.deepEqual(
    filterProjects(portfolioData.projects, 'all').map((project) => project.slug),
    ['mini-market', '3keys', 'wessam', 'skills-bank', 'glimsy', 'vocacy', 'peip', 'qa3aa', 'mixed-miles', 'petarea', 'buyzo', 'intelligencia', 'jeddahderm', 'logistics', 'smart-shopping', 'banque-misr']
  );

  const threeKeys = getProjectBySlug('3keys');
  assert.equal(
    threeKeys?.coverImage,
    '/assets/aistudio/Luxury_real_estate_poster_design_899001f8_7b427d02.jpg',
  );
  assert.ok((threeKeys?.coverAlt?.en.trim().length ?? 0) > 0);
  assert.ok((threeKeys?.coverAlt?.ar.trim().length ?? 0) > 0);

  const wessam = getProjectBySlug('wessam');
  assert.equal(wessam?.coverImage, '/assets/aistudio/image_c1a45e6c.png');
  assert.ok((wessam?.coverAlt?.en.trim().length ?? 0) > 0);
  assert.ok((wessam?.coverAlt?.ar.trim().length ?? 0) > 0);

  const miniMarket = getProjectBySlug('mini-market');
  assert.equal(miniMarket?.coverImage, '/assets/aistudio/Cover_e6ead924.png');
  assert.ok((miniMarket?.coverAlt?.en.trim().length ?? 0) > 0);
  assert.ok((miniMarket?.coverAlt?.ar.trim().length ?? 0) > 0);

  const glimsy = getProjectBySlug('glimsy');
  assert.equal(glimsy?.coverImage, '/assets/aistudio/Thumbnail__1__0b1cb075.jpg');
  assert.equal(glimsy?.coverBorder, 'light');
  assert.ok((glimsy?.coverAlt?.en.trim().length ?? 0) > 0);
  assert.ok((glimsy?.coverAlt?.ar.trim().length ?? 0) > 0);

  const qa3aa = getProjectBySlug('qa3aa');
  assert.equal(qa3aa?.coverImage, '/assets/aistudio/Wessam_Portfolio_Cover__1__f53b585a.png');
  assert.equal(qa3aa?.coverBorder, 'light');
  assert.ok((qa3aa?.coverAlt?.en.trim().length ?? 0) > 0);
  assert.ok((qa3aa?.coverAlt?.ar.trim().length ?? 0) > 0);

  const peip = getProjectBySlug('peip');
  assert.equal(peip?.coverImage, '/assets/aistudio/Healthcare_product_showcase_UI_d__e765791d_2K_b91f482a.jpg');
  assert.equal(peip?.coverBorder, 'light');
  assert.ok((peip?.coverAlt?.en.trim().length ?? 0) > 0);
  assert.ok((peip?.coverAlt?.ar.trim().length ?? 0) > 0);

  const mixedMiles = getProjectBySlug('mixed-miles');
  assert.equal(mixedMiles?.coverImage, '/assets/aistudio/Wessam_Portfolio_Cover__3__f26a5561.png');
  assert.equal(mixedMiles?.coverBorder, 'light');
  assert.ok((mixedMiles?.coverAlt?.en.trim().length ?? 0) > 0);
  assert.ok((mixedMiles?.coverAlt?.ar.trim().length ?? 0) > 0);

  const skillsBank = getProjectBySlug('skills-bank');
  assert.equal(skillsBank?.coverImage, '/assets/aistudio/Hero_section_f84a0250.jpg');
  assert.equal(skillsBank?.coverBorder, 'light');
  assert.ok((skillsBank?.coverAlt?.en.trim().length ?? 0) > 0);
  assert.ok((skillsBank?.coverAlt?.ar.trim().length ?? 0) > 0);

  const vocacy = getProjectBySlug('vocacy');
  assert.equal(vocacy?.coverImage, '/assets/aistudio/Vocacy-Website_Homepage_0aac5831.jpg');
  assert.equal(vocacy?.coverBorder, 'light');
  assert.ok((vocacy?.coverAlt?.en.trim().length ?? 0) > 0);
  assert.ok((vocacy?.coverAlt?.ar.trim().length ?? 0) > 0);

  const smartShopping = getProjectBySlug('smart-shopping');
  assert.equal(smartShopping?.coverImage, '/assets/aistudio/Container_61173e2a.jpg');
  assert.equal(smartShopping?.coverBorder, 'light');
  assert.ok((smartShopping?.coverAlt?.en.trim().length ?? 0) > 0);
  assert.ok((smartShopping?.coverAlt?.ar.trim().length ?? 0) > 0);

  const logistics = getProjectBySlug('logistics');
  assert.equal(logistics?.coverImage, '/assets/aistudio/Wessam_Portfolio_Cover_32352ee5.jpg');
  assert.equal(logistics?.coverBorder, 'light');
  assert.ok((logistics?.coverAlt?.en.trim().length ?? 0) > 0);
  assert.ok((logistics?.coverAlt?.ar.trim().length ?? 0) > 0);

  const petarea = getProjectBySlug('petarea');
  assert.equal(petarea?.coverImage, '/assets/aistudio/petarea_bfa07fa8.jpg');
  assert.equal(petarea?.coverBorder, 'light');
  assert.ok((petarea?.coverAlt?.en.trim().length ?? 0) > 0);
  assert.ok((petarea?.coverAlt?.ar.trim().length ?? 0) > 0);

  const jeddahderm = getProjectBySlug('jeddahderm');
  assert.equal(jeddahderm?.coverImage, '/assets/aistudio/Jeddahderm_d970f674.jpg');
  assert.equal(jeddahderm?.coverBorder, 'light');
  assert.ok((jeddahderm?.coverAlt?.en.trim().length ?? 0) > 0);
  assert.ok((jeddahderm?.coverAlt?.ar.trim().length ?? 0) > 0);

  const intelligencia = getProjectBySlug('intelligencia');
  assert.equal(intelligencia?.coverImage, '/assets/aistudio/Intellgancia_UI_Presenationos_3255147f.jpg');
  assert.equal(intelligencia?.coverBorder, 'light');
  assert.ok((intelligencia?.coverAlt?.en.trim().length ?? 0) > 0);
  assert.ok((intelligencia?.coverAlt?.ar.trim().length ?? 0) > 0);

  const banqueMisr = getProjectBySlug('banque-misr');
  assert.equal(banqueMisr?.coverImage, '/assets/aistudio/case_study_of_bank_misr__1__5be05a07.jpg');
  assert.equal(banqueMisr?.coverBorder, 'light');
  assert.ok((banqueMisr?.coverAlt?.en.trim().length ?? 0) > 0);
  assert.ok((banqueMisr?.coverAlt?.ar.trim().length ?? 0) > 0);

  // Case study detail heroes stay on schematic manifest slots
  assert.equal(getMediaSlot('3keys', 'hero')?.src, '/projects/3keys/hero.webp');
  assert.equal(getMediaSlot('wessam', 'hero')?.src, '/projects/wessam/hero.webp');
  assert.equal(getMediaSlot('mini-market', 'hero')?.src, '/projects/mini-market/hero.webp');
  assert.equal(getMediaSlot('glimsy', 'hero')?.src, '/projects/glimsy/hero.webp');
  assert.equal(getMediaSlot('qa3aa', 'hero')?.src, '/projects/qa3aa/hero.webp');
  assert.equal(getMediaSlot('peip', 'hero')?.src, '/projects/peip/hero.webp');
  assert.equal(getMediaSlot('mixed-miles', 'hero')?.src, '/projects/mixed-miles/hero.webp');
  assert.equal(getMediaSlot('skills-bank', 'hero')?.src, '/projects/skills-bank/hero.webp');
  assert.equal(getMediaSlot('vocacy', 'hero')?.src, '/projects/vocacy/hero.webp');
  assert.equal(getMediaSlot('smart-shopping', 'hero')?.src, '/projects/smart-shopping/hero.webp');
  assert.equal(getMediaSlot('logistics', 'hero')?.src, '/projects/logistics/hero.webp');
  assert.equal(getMediaSlot('petarea', 'hero')?.src, '/projects/petarea/hero.webp');
  assert.equal(getMediaSlot('jeddahderm', 'hero')?.src, '/projects/jeddahderm/hero.webp');
  assert.equal(getMediaSlot('intelligencia', 'hero')?.src, '/projects/intelligencia/hero.webp');
  assert.equal(getMediaSlot('banque-misr', 'hero')?.src, '/projects/banque-misr/hero.webp');
});

test('19 · 3KEYS case study hero uses dark dual-screen showcase image while keeping other slots schematic', () => {
  const threeKeysHero = getMediaSlot('3keys', 'hero');
  assert.ok(threeKeysHero, '3KEYS hero slot must exist');
  assert.equal(
    threeKeysHero.customSrc,
    '/assets/aistudio/hero_aba250a0.jpg',
  );
  assert.equal(threeKeysHero.surfaceVariant, 'dark');
  assert.equal(threeKeysHero.surfaceBg, '#111010');
  assert.equal(threeKeysHero.borderClass, 'border-[#2E2C2A] hover:border-zinc-500');
  assert.equal(threeKeysHero.brightnessClass, 'brightness-[1.08]');
  assert.equal(threeKeysHero.hoverScale, '1.02');
  assert.equal(
    threeKeysHero.caption.en,
    'Hero · Homepage and agent dashboard together in the dark theme',
  );
  assert.equal(threeKeysHero.src, '/projects/3keys/hero.webp');

});

test('20 · 3KEYS Decision 01 uses annotated dark UI showcase on #111010 while preserving caption and other placeholders', () => {
  const decision1 = getMediaSlot('3keys', 'decision-1');
  assert.ok(decision1, '3KEYS decision-1 slot must exist');
  assert.equal(decision1.customSrc, '/assets/aistudio/decesion1_0c47170e.jpg');
  assert.equal(decision1.surfaceVariant, 'dark');
  assert.equal(decision1.surfaceBg, '#111010');
  assert.equal(decision1.brightnessClass, 'brightness-[1.08]');
  assert.equal(decision1.hoverScale, '1.02');
  assert.equal(decision1.decisionLabel?.en, 'One tap logs a lead');
  assert.equal(
    decision1.caption.en,
    'Decision 01 · Property card and detail with the Call and WhatsApp buttons, annotated',
  );
  assert.equal(decision1.src, '/projects/3keys/decision-1.webp');

});

test('21 · 3KEYS Decision 02 uses 3-step verification showcase on #111010 while preserving caption and remaining placeholders', () => {
  const decision2 = getMediaSlot('3keys', 'decision-2');
  assert.ok(decision2, '3KEYS decision-2 slot must exist');
  assert.equal(decision2.customSrc, '/assets/aistudio/decesion_2_bce3a1ba.jpg');
  assert.equal(decision2.surfaceVariant, 'dark');
  assert.equal(decision2.surfaceBg, '#111010');
  assert.equal(decision2.brightnessClass, 'brightness-[1.08]');
  assert.equal(decision2.hoverScale, '1.02');
  assert.equal(decision2.decisionLabel?.en, 'Three steps verify every agent before listing');
  assert.equal(decision2.caption.en, 'Decision 02 · The 3-step agent verification flow');
  assert.equal(decision2.src, '/projects/3keys/decision-2.webp');

});

test('22 · 3KEYS Decision 03 uses Special Request showcase on #111010 while preserving caption and remaining placeholders', () => {
  const decision3 = getMediaSlot('3keys', 'decision-3');
  assert.ok(decision3, '3KEYS decision-3 slot must exist');
  assert.equal(decision3.customSrc, '/assets/aistudio/decesion_3_05741779.jpg');
  assert.equal(decision3.surfaceVariant, 'dark');
  assert.equal(decision3.surfaceBg, '#111010');
  assert.equal(decision3.brightnessClass, 'brightness-[1.08]');
  assert.equal(decision3.hoverScale, '1.02');
  assert.equal(decision3.decisionLabel?.en, 'Structured buyer briefs go straight to sales');
  assert.equal(decision3.caption.en, 'Decision 03 · The Special Request screen');
  assert.equal(decision3.src, '/projects/3keys/decision-3.webp');

});

test('23 · 3KEYS User flow uses agent leads dashboard showcase on #111010 while preserving caption and remaining placeholders', () => {
  const flow = getMediaSlot('3keys', 'flow');
  assert.ok(flow, '3KEYS flow slot must exist');
  assert.equal(flow.customSrc, '/assets/aistudio/Creating_UX_showcase_graphic_d6a239a2_74b0f279.jpg');
  assert.equal(flow.surfaceVariant, 'dark');
  assert.equal(flow.surfaceBg, '#111010');
  assert.equal(flow.borderClass, 'border-[#2E2C2A] hover:border-zinc-500');
  assert.equal(flow.brightnessClass, 'brightness-[1.08]');
  assert.equal(flow.hoverScale, '1.02');
  assert.equal(flow.caption.en, 'User flow · The agent leads page (calls versus WhatsApp)');
  assert.equal(flow.src, '/projects/3keys/flow.webp');

});

test('24 · 3KEYS System uses Arabic/English side-by-side showcase on #111010 while preserving caption and final gallery placeholders', () => {
  const system = getMediaSlot('3keys', 'system');
  assert.ok(system, '3KEYS system slot must exist');
  assert.equal(system.customSrc, '/assets/aistudio/System_Arabic_and_English_side_by_side_1ea542cc.jpg');
  assert.equal(system.surfaceVariant, 'dark');
  assert.equal(system.surfaceBg, '#111010');
  assert.equal(system.borderClass, 'border-[#2E2C2A] hover:border-zinc-500');
  assert.equal(system.brightnessClass, 'brightness-[1.08]');
  assert.equal(system.hoverScale, '1.02');
  assert.equal(system.caption.en, 'System · Arabic and English side by side');
  assert.equal(system.src, '/projects/3keys/system.webp');

});

test('25 · 3KEYS Final 01-06 grid boxes use exact ordered images on dark surfaces in 16:10 with 1.02 hover scale', () => {
  const expected = [
    ['final-1', '/assets/aistudio/Final_01__Homepage_63c48d83.jpg', 'Final 01 · Homepage', '#111010'],
    ['final-2', '/assets/aistudio/Final_02_Search_0973000c.jpg', 'Final 02 · Search', '#111010'],
    ['final-3', '/assets/aistudio/UI_presentation_card_for_propert__dbcc17b0_156a97e5.jpg', 'Final 03 · Add-property wizard', '#121010'],
    ['final-4', '/assets/aistudio/agency_approval_queue_6b45c756.jpg', 'Final 04 · Approval queue', '#121010'],
    ['final-5', '/assets/aistudio/report_and_analytics_16x10.jpg', 'Final 05 · Reports', '#121010'],
    ['final-6', '/assets/aistudio/frame_6_f0b6b5be.png', 'Final 06 · Mobile', '#111010'],
  ] as const;

  for (const [slot, customSrc, captionEn, surfaceBg] of expected) {
    const item = getMediaSlot('3keys', slot);
    assert.ok(item, `3KEYS ${slot} must exist`);
    assert.equal(item.customSrc, customSrc);
    assert.equal(item.width, 1600);
    assert.equal(item.height, 1000);
    assert.equal(item.surfaceVariant, 'dark');
    assert.equal(item.surfaceBg, surfaceBg);
    assert.equal(item.borderClass, 'border-[#2E2C2A] hover:border-zinc-500');
    assert.equal(item.brightnessClass, 'brightness-[1.08]');
    assert.equal(item.hoverScale, '1.02');
    assert.equal(item.caption.en, captionEn);
    assert.equal(item.src, `/projects/3keys/${slot}.webp`);
  }

});

test('26 · Mini Market Hero uses presentation showcase with rounded-xl while preserving remaining placeholders', () => {
  const miniHero = getMediaSlot('mini-market', 'hero');
  assert.ok(miniHero, 'Mini Market hero slot must exist');
  assert.equal(
    miniHero.customSrc,
    '/assets/aistudio/Mini_Market_UI_presentation_show__30729f6a_25f0a376.jpg',
  );
  assert.equal(miniHero.surfaceVariant, 'light');
  assert.equal(miniHero.rounded, true);
  assert.equal(miniHero.caption.en, 'Hero · The app and the dashboard together');
  assert.equal(miniHero.src, '/projects/mini-market/hero.webp');

});

test('27 · Mini Market Context (before) uses UX architecture & wireframes image in 16:9 rounded-xl light frame while keeping remaining slots schematic', () => {
  const miniBefore = getMediaSlot('mini-market', 'before');
  assert.ok(miniBefore, 'Mini Market before slot must exist');
  assert.equal(miniBefore.customSrc, '/assets/aistudio/image_55237109.png');
  assert.equal(miniBefore.width, 1600);
  assert.equal(miniBefore.height, 900);
  assert.equal(miniBefore.surfaceVariant, 'light');
  assert.equal(miniBefore.rounded, true);
  assert.equal(miniBefore.caption.en, 'Before · User flows and low-fidelity wireframes');
  assert.equal(miniBefore.src, '/projects/mini-market/before.webp');

});

test('28 · Mini Market Decision 01 uses annotated chat order flow on #F4F7F5 while preserving header bar, caption, and remaining placeholders', () => {
  const miniDecision1 = getMediaSlot('mini-market', 'decision-1');
  assert.ok(miniDecision1, 'Mini Market decision-1 slot must exist');
  assert.equal(miniDecision1.customSrc, '/assets/aistudio/image_56a4b866.png');
  assert.equal(miniDecision1.width, 1600);
  assert.equal(miniDecision1.height, 900);
  assert.equal(miniDecision1.surfaceVariant, 'light');
  assert.equal(miniDecision1.surfaceBg, '#F4F7F5');
  assert.equal(miniDecision1.decisionLabel?.en, 'Order status updates live inside chat');
  assert.equal(miniDecision1.caption.en, 'Decision 01 · The chat order flow with status, annotated');
  assert.equal(miniDecision1.src, '/projects/mini-market/decision-1.webp');

});

test('29 · Mini Market Decision 03 uses Stock & Expiry Dashboard on #F4F7F5 while preserving caption and remaining placeholders', () => {
  const miniDecision3 = getMediaSlot('mini-market', 'decision-3');
  assert.ok(miniDecision3, 'Mini Market decision-3 slot must exist');
  assert.equal(miniDecision3.customSrc, '/assets/aistudio/image_9da03304.png');
  assert.equal(miniDecision3.width, 1600);
  assert.equal(miniDecision3.height, 900);
  assert.equal(miniDecision3.surfaceVariant, 'light');
  assert.equal(miniDecision3.surfaceBg, '#F4F7F5');
  assert.equal(miniDecision3.caption.en, 'Decision 03 · The dashboard: stock and expiry');
  assert.equal(miniDecision3.src, '/projects/mini-market/decision-3.webp');

});

test('30 · Mini Market System uses Design System Sheet on #F4F7F5 while preserving caption and Final 06 placeholder', () => {
  const miniSystem = getMediaSlot('mini-market', 'system');
  assert.ok(miniSystem, 'Mini Market system slot must exist');
  assert.equal(miniSystem.customSrc, '/assets/aistudio/image_adab3f66.png');
  assert.equal(miniSystem.width, 1600);
  assert.equal(miniSystem.height, 900);
  assert.equal(miniSystem.surfaceVariant, 'light');
  assert.equal(miniSystem.surfaceBg, '#F4F7F5');
  assert.equal(miniSystem.caption.en, 'System · Design system sheet');
  assert.equal(miniSystem.src, '/projects/mini-market/system.webp');

});

test('31 · Mini Market Final 01-05 grid boxes use exact ordered images on #F4F7F5 with 1.03 hover scale', () => {
  const expected = [
    ['final-1', '/assets/aistudio/image_da45d349.png', 'Final 01 · Customer storefront & categories'],
    ['final-2', '/assets/aistudio/image_880c2f77.png', 'Final 02 · Product detail & quick add'],
    ['final-3', '/assets/aistudio/image_31182628.png', 'Final 03 · Cart & shop selection'],
    ['final-4', '/assets/aistudio/image_391470e7.png', 'Final 04 · Live customer-to-shop order chat'],
    ['final-5', '/assets/aistudio/image_927481cc.png', 'Final 05 · Shop owner order management'],
  ] as const;

  for (const [slot, customSrc, captionEn] of expected) {
    const item = getMediaSlot('mini-market', slot);
    assert.ok(item, `Mini Market ${slot} must exist`);
    assert.equal(item.customSrc, customSrc);
    assert.equal(item.width, 1600);
    assert.equal(item.height, 900);
    assert.equal(item.surfaceVariant, 'light');
    assert.equal(item.surfaceBg, '#F4F7F5');
    assert.equal(item.hoverScale, '1.03');
    assert.equal(item.caption.en, captionEn);
    assert.equal(item.src, `/projects/mini-market/${slot}.webp`);
  }

});

test('32 · Mini Market Final 06 uses edge-to-edge 16:10 showcase on #F4F7F5 matching Final 01-05 height and 1.03 hover scale', () => {
  const miniFinal6 = getMediaSlot('mini-market', 'final-6');
  assert.ok(miniFinal6, 'Mini Market final-6 slot must exist');
  assert.equal(
    miniFinal6.customSrc,
    '/assets/aistudio/Mini_Market_Product_Details_Dashboard_60ab91bd.png',
  );
  assert.equal(miniFinal6.width, 1600);
  assert.equal(miniFinal6.height, 900);
  assert.equal(miniFinal6.imageFit, undefined);
  assert.equal(miniFinal6.surfaceVariant, 'light');
  assert.equal(miniFinal6.surfaceBg, '#F4F7F5');
  assert.equal(miniFinal6.hoverScale, '1.03');
  assert.equal(miniFinal6.caption.en, 'Final 06 · Stock & expiry dashboard view');
  assert.equal(miniFinal6.src, '/projects/mini-market/final-6.webp');

  for (const n of [1, 2, 3, 4, 5, 6]) {
    const slot = getMediaSlot('mini-market', `final-${n}` as any);
    assert.equal(slot?.width, 1600);
    assert.equal(slot?.height, 900);
  }

});

test('33 · Wessam case study hero uses showcase image with rounded-xl while keeping remaining slots schematic', () => {
  const wessamHero = getMediaSlot('wessam', 'hero');
  assert.ok(wessamHero, 'Wessam hero slot must exist');
  assert.equal(
    wessamHero.customSrc,
    '/assets/aistudio/image_c1a45e6c.png',
  );
  assert.equal(wessamHero.width, 1600);
  assert.equal(wessamHero.height, 900);
  assert.equal(wessamHero.surfaceVariant, 'light');
  assert.equal(wessamHero.rounded, true);
  assert.equal(wessamHero.hoverScale, undefined);
  assert.equal(
    wessamHero.caption.en,
    'Hero frame · Wessam multi-role government legal workspace',
  );
  assert.equal(
    wessamHero.caption.ar,
    'لقطة رئيسية · مساحة عمل Wessam الحكومية متعددة الأدوار',
  );
  assert.equal(wessamHero.src, '/projects/wessam/hero.webp');

});

test('34 · Wessam Context (before) uses minimalist native SVG/React permissions boundary diagram while keeping remaining slots intact', () => {
  const wessamBefore = getMediaSlot('wessam', 'before');
  assert.ok(wessamBefore, 'Wessam before slot must exist');
  assert.equal(wessamBefore.diagramId, 'wessam-permissions');
  assert.equal(wessamBefore.customSrc, undefined);
  assert.equal(wessamBefore.width, 1600);
  assert.equal(wessamBefore.height, 900);
  assert.equal(wessamBefore.surfaceVariant, 'light');
  assert.equal(wessamBefore.surfaceBg, '#FFFFFF');
  assert.equal(wessamBefore.rounded, true);
  assert.equal(wessamBefore.hoverScale, undefined);
  assert.equal(
    wessamBefore.caption.en,
    'Permissions boundary · Mapping actor isolation across ministry & law firms',
  );
  assert.equal(
    wessamBefore.caption.ar,
    'حدود الصلاحيات · عزل البيانات بين الوزارة ومكاتب المحاماة',
  );
  assert.equal(wessamBefore.src, '/projects/wessam/before.webp');

});

test('35 · Wessam Decision 01 uses annotated workspace scoping image on #F8FAFC while preserving header bar, caption, and remaining placeholders', () => {
  const wessamDecision1 = getMediaSlot('wessam', 'decision-1');
  assert.ok(wessamDecision1, 'Wessam decision-1 slot must exist');
  assert.equal(
    wessamDecision1.customSrc,
    '/assets/aistudio/decesion_1__9c6ac899.jpg',
  );
  assert.equal(wessamDecision1.width, 1600);
  assert.equal(wessamDecision1.height, 900);
  assert.equal(wessamDecision1.surfaceVariant, 'light');
  assert.equal(wessamDecision1.surfaceBg, '#F8FAFC');
  assert.equal(wessamDecision1.hoverScale, '1.02');
  assert.equal(
    wessamDecision1.decisionLabel?.en,
    'Core structure maps directly to user roles',
  );
  assert.equal(
    wessamDecision1.caption.en,
    'Decision 01 · Role-based workspace scoping',
  );
  assert.equal(
    wessamDecision1.caption.ar,
    'القرار ٠١ · تخصيص مساحة العمل حسب الدور',
  );
  assert.equal(wessamDecision1.src, '/projects/wessam/decision-1.webp');

});

test('36 · Wessam Decision 03 uses annotated status & audit image on #F8FAFC with object-contain while preserving header bar and caption', () => {
  const wessamDecision3 = getMediaSlot('wessam', 'decision-3');
  assert.ok(wessamDecision3, 'Wessam decision-3 slot must exist');
  assert.equal(wessamDecision3.customSrc, '/assets/aistudio/decesion3_201bc64a.jpg');
  assert.equal(wessamDecision3.width, 1600);
  assert.equal(wessamDecision3.height, 1000);
  assert.equal(wessamDecision3.imageFit, 'contain');
  assert.equal(wessamDecision3.surfaceVariant, 'light');
  assert.equal(wessamDecision3.surfaceBg, '#F8FAFC');
  assert.equal(wessamDecision3.hoverScale, '1.02');
  assert.equal(wessamDecision3.expandBackdrop, 'frosted');
  assert.equal(
    wessamDecision3.decisionLabel?.en,
    'States stay consistent across screens',
  );
  assert.equal(
    wessamDecision3.caption.en,
    'Decision 03 · Case status tracking & audit clarity',
  );
  assert.equal(
    wessamDecision3.caption.ar,
    'القرار ٠٣ · تتبع حالة القضايا ووضوح المراجعة',
  );
  assert.equal(wessamDecision3.src, '/projects/wessam/decision-3.webp');

});

test('37 · Wessam Decision 02 uses annotated bidding flow image on #F8FAFC with object-contain while preserving header bar and caption', () => {
  const wessamDecision2 = getMediaSlot('wessam', 'decision-2');
  assert.ok(wessamDecision2, 'Wessam decision-2 slot must exist');
  assert.equal(wessamDecision2.customSrc, '/assets/aistudio/decesion2___2__32e4fb82.jpg');
  assert.equal(wessamDecision2.width, 1600);
  assert.equal(wessamDecision2.height, 1000);
  assert.equal(wessamDecision2.imageFit, 'contain');
  assert.equal(wessamDecision2.surfaceVariant, 'light');
  assert.equal(wessamDecision2.surfaceBg, '#F8FAFC');
  assert.equal(wessamDecision2.hoverScale, '1.02');
  assert.equal(wessamDecision2.expandBackdrop, 'frosted');
  assert.equal(
    wessamDecision2.decisionLabel?.en,
    'Clear hierarchy keeps primary actions visible',
  );
  assert.equal(
    wessamDecision2.caption.en,
    'Decision 02 · Law firm competitive bidding flow',
  );
  assert.equal(
    wessamDecision2.caption.ar,
    'القرار ٠٢ · مسار تنافس مكاتب المحاماة',
  );
  assert.equal(wessamDecision2.src, '/projects/wessam/decision-2.webp');

});

test('38 · Wessam System flow uses lifecycle diagram in 16:9 rounded-xl frame on #F8FAFC while keeping remaining placeholders', () => {
  const wessamFlow = getMediaSlot('wessam', 'flow');
  assert.ok(wessamFlow, 'Wessam flow slot must exist');
  assert.equal(wessamFlow.customSrc, '/assets/aistudio/image_9604bd79.png');
  assert.equal(wessamFlow.width, 1600);
  assert.equal(wessamFlow.height, 900);
  assert.equal(wessamFlow.surfaceVariant, 'light');
  assert.equal(wessamFlow.surfaceBg, '#F8FAFC');
  assert.equal(wessamFlow.rounded, true);
  assert.equal(wessamFlow.hoverScale, undefined);
  assert.equal(
    wessamFlow.caption.en,
    'System flow · End-to-end legal assignment lifecycle',
  );
  assert.equal(
    wessamFlow.caption.ar,
    'تدفق النظام · دورة حياة التكليف القانوني كاملة',
  );
  assert.equal(wessamFlow.src, '/projects/wessam/flow.webp');

});

test('39 · Wessam System (UI architecture) uses showcase diagram in 16:9 rounded-xl frame on #F8FAFC while keeping Final 01-03 schematic', () => {
  const wessamSystem = getMediaSlot('wessam', 'system');
  assert.ok(wessamSystem, 'Wessam system slot must exist');
  assert.equal(wessamSystem.customSrc, '/assets/aistudio/image_d112fd44.png');
  assert.equal(wessamSystem.width, 1600);
  assert.equal(wessamSystem.height, 900);
  assert.equal(wessamSystem.surfaceVariant, 'light');
  assert.equal(wessamSystem.surfaceBg, '#F8FAFC');
  assert.equal(wessamSystem.rounded, true);
  assert.equal(wessamSystem.hoverScale, undefined);
  assert.equal(
    wessamSystem.caption.en,
    'UI architecture · Dense tables, status badges & Arabic RTL hierarchy',
  );
  assert.equal(
    wessamSystem.caption.ar,
    'معمارية الواجهة · جداول البيانات والتسلسل البصري العربي',
  );
  assert.equal(wessamSystem.src, '/projects/wessam/system.webp');

});

test('40 · Wessam Final 01-03 grid boxes use exact ordered images on #F8FAFC in 16:10 with 1.02 hover scale', () => {
  const expected = [
    ['final-1', '/assets/aistudio/final_screen_1_49182e6b.jpg', 'Final screen 01 · Ministry oversight queue'],
    ['final-2', '/assets/aistudio/final_screen_2_9395422d.jpg', 'Final screen 02 · Law firm bid submission view'],
    ['final-3', '/assets/aistudio/final_screen_3_role_permission_ac0e61fc.jpg', 'Final screen 03 · Role permissions matrix'],
  ] as const;

  for (const [slot, customSrc, captionEn] of expected) {
    const item = getMediaSlot('wessam', slot);
    assert.ok(item, `Wessam ${slot} must exist`);
    assert.equal(item.customSrc, customSrc);
    assert.equal(item.width, 1600);
    assert.equal(item.height, 1000);
    assert.equal(item.imageFit, undefined);
    assert.equal(item.surfaceVariant, 'light');
    assert.equal(item.surfaceBg, '#F8FAFC');
    assert.equal(item.hoverScale, '1.02');
    assert.equal(item.caption.en, captionEn);
    assert.equal(item.src, `/projects/wessam/${slot}.webp`);
  }

});

test('41 · Glimsy all 10 case study media slots use exact attached assets, framing, and captions while keeping Home cover untouched', () => {
  const glimsyMedia = getProjectMedia('glimsy');
  assert.deepEqual(
    glimsyMedia.map((m) => m.slot),
    [
      'hero',
      'before',
      'decision-1',
      'decision-2',
      'decision-3',
      'flow',
      'system',
      'final-1',
      'final-2',
      'final-3',
    ]
  );

  const hero = getMediaSlot('glimsy', 'hero');
  assert.equal(hero?.customSrc, '/assets/aistudio/hero_frame_8a5aa590.jpg');
  assert.equal(hero?.width, 1600);
  assert.equal(hero?.height, 900);
  assert.equal(hero?.caption.en, 'Hero frame · Glimsy (Social)');
  assert.equal(hero?.hoverScale, '1.02');

  const before = getMediaSlot('glimsy', 'before');
  assert.equal(before?.customSrc, '/assets/aistudio/02___Problem_framing___Glimsy_scope_and_user_structure_f0869295.jpg');
  assert.equal(before?.width, 1600);
  assert.equal(before?.height, 900);
  assert.equal(before?.caption.en, 'Problem framing · Glimsy scope and user structure');

  const decision1 = getMediaSlot('glimsy', 'decision-1');
  assert.equal(decision1?.customSrc, '/assets/aistudio/primary_workflow_decesion_1_72a4e426.jpg');
  assert.equal(decision1?.width, 1600);
  assert.equal(decision1?.height, 900);
  assert.equal(decision1?.caption.en, 'Decision 01 · Primary workflow architecture');

  const decision2 = getMediaSlot('glimsy', 'decision-2');
  assert.ok(decision2, 'Glimsy decision-2 must exist');
  assert.equal(decision2.customSrc, '/assets/aistudio/information_hierachy_db811efc.jpg');
  assert.equal(decision2.width, 1600);
  assert.equal(decision2.height, 1200);
  assert.equal(decision2.imageFit, 'contain');
  assert.equal(decision2.surfaceVariant, 'light');
  assert.equal(decision2.surfaceBg, '#F8F7FC');
  assert.equal(decision2.hoverScale, '1.02');
  assert.equal(decision2.expandBackdrop, 'frosted');
  assert.equal(decision2.caption.en, 'Decision 02 · Information hierarchy and navigation');

  const decision3 = getMediaSlot('glimsy', 'decision-3');
  assert.ok(decision3, 'Glimsy decision-3 must exist');
  assert.equal(
    decision3.customSrc,
    '/assets/aistudio/Creating_mobile_UI_showcase_card_33357f4e_2K_8962a54d.jpg'
  );
  assert.equal(decision3.width, 1600);
  assert.equal(decision3.height, 1200);
  assert.equal(decision3.imageFit, 'contain');
  assert.equal(decision3.surfaceVariant, 'light');
  assert.equal(decision3.surfaceBg, '#F3F2F8');
  assert.equal(decision3.hoverScale, '1.02');
  assert.equal(decision3.expandBackdrop, 'frosted');
  assert.equal(decision3.decisionLabel?.en, 'States stay consistent across screens');
  assert.equal(decision3.caption.en, 'Decision 03 · Component consistency across states');

  const flow = getMediaSlot('glimsy', 'flow');
  assert.equal(flow?.customSrc, '/assets/aistudio/06___User_flow___Core_Glimsy_journeys_e9ce3238.jpg');
  assert.equal(flow?.width, 1600);
  assert.equal(flow?.height, 900);
  assert.equal(flow?.caption.en, 'User flow · Core Glimsy journeys');

  const system = getMediaSlot('glimsy', 'system');
  assert.equal(system?.customSrc, '/assets/aistudio/design_system_000b13f0.jpg');
  assert.equal(system?.width, 1600);
  assert.equal(system?.height, 900);
  assert.equal(system?.caption.en, 'Design system · Reusable tokens and UI primitives');

  for (const [slot, customSrc, captionEn] of [
    ['final-1', '/assets/aistudio/primary_screen_solution_01_cc01d6d3.jpg', 'Final screen 01 · Glimsy primary view'],
    ['final-2', '/assets/aistudio/detail_workflow_solution_02_59d74354.jpg', 'Final screen 02 · Glimsy detail workflow'],
    ['final-3', '/assets/aistudio/10___Final_screen_03___Glimsy_profile_and_available_states_2975a20d.jpg', 'Final screen 03 · Glimsy responsive state'],
  ] as const) {
    const item = getMediaSlot('glimsy', slot);
    assert.ok(item, `Glimsy ${slot} must exist`);
    assert.equal(item.customSrc, customSrc);
    assert.equal(item.width, 1600);
    assert.equal(item.height, 1000);
    assert.equal(item.imageFit, undefined);
    assert.equal(item.surfaceVariant, 'light');
    assert.equal(item.surfaceBg, '#F8F7FC');
    assert.equal(item.hoverScale, '1.02');
    assert.equal(item.caption.en, captionEn);
  }

  // Home cover for Glimsy and unconfigured projects remain untouched
  assert.equal(getProjectBySlug('glimsy')?.coverImage, '/assets/aistudio/Thumbnail__1__0b1cb075.jpg');
});

test('42 · Qa3aa all 10 case study media slots and Home More Work cover use exact attached assets, framing, and captions', () => {
  const qa3aaMedia = getProjectMedia('qa3aa');
  assert.deepEqual(
    qa3aaMedia.map((m) => m.slot),
    [
      'hero',
      'before',
      'decision-1',
      'decision-2',
      'decision-3',
      'flow',
      'system',
      'final-1',
      'final-2',
      'final-3',
    ]
  );

  const hero = getMediaSlot('qa3aa', 'hero');
  assert.equal(hero?.customSrc, '/assets/aistudio/hero_frame__2__23790893.jpg');
  assert.equal(hero?.width, 1600);
  assert.equal(hero?.height, 900);
  assert.equal(hero?.caption.en, 'Hero frame · Qa3aa (Events marketplace)');
  assert.equal(hero?.hoverScale, '1.02');
  assert.equal(getProjectBySlug('qa3aa')?.coverImage, '/assets/aistudio/Wessam_Portfolio_Cover__1__f53b585a.png');

  const before = getMediaSlot('qa3aa', 'before');
  assert.equal(before?.customSrc, '/assets/aistudio/scope_problem_framing_12f816f2.jpg');
  assert.equal(before?.width, 1600);
  assert.equal(before?.height, 900);
  assert.equal(before?.caption.en, 'Problem framing · Qa3aa scope and user structure');

  const decision1 = getMediaSlot('qa3aa', 'decision-1');
  assert.equal(decision1?.customSrc, '/assets/aistudio/Decision_01___Primary_workflow_architecture_527045d7.jpg');
  assert.equal(decision1?.width, 1600);
  assert.equal(decision1?.height, 900);
  assert.equal(decision1?.caption.en, 'Decision 01 · Primary workflow architecture');

  for (const [slot, customSrc, captionEn] of [
    [
      'decision-2',
      '/assets/aistudio/04_decision_02_hierarchy.png___Decision_02___Information_hierarchy_and_ed2aa711.jpg',
      'Decision 02 · Information hierarchy and navigation',
    ],
    [
      'decision-3',
      '/assets/aistudio/5._05_decision_03_consistency.png___Decision_03___Component_consistency_across_states_4bcb496d.jpg',
      'Decision 03 · Component consistency across states',
    ],
  ] as const) {
    const item = getMediaSlot('qa3aa', slot);
    assert.ok(item, `Qa3aa ${slot} must exist`);
    assert.equal(item.customSrc, customSrc);
    assert.equal(item.width, 1600);
    assert.equal(item.height, 1200);
    assert.equal(item.imageFit, 'contain');
    assert.equal(item.surfaceVariant, 'light');
    assert.equal(item.surfaceBg, '#FAF9F6');
    assert.equal(item.hoverScale, '1.02');
    assert.equal(item.expandBackdrop, 'frosted');
    assert.equal(item.caption.en, captionEn);
  }

  const flow = getMediaSlot('qa3aa', 'flow');
  assert.equal(flow?.customSrc, '/assets/aistudio/Create_user_flow_diagram_17a65b7e_00f55b30.jpg');
  assert.equal(flow?.width, 1600);
  assert.equal(flow?.height, 900);
  assert.equal(flow?.caption.en, 'User flow · Core Qa3aa journeys');

  const system = getMediaSlot('qa3aa', 'system');
  assert.equal(system?.customSrc, '/assets/aistudio/Create_Design_System_Sheet_39ba08e0_d5323805.jpg');
  assert.equal(system?.width, 1600);
  assert.equal(system?.height, 900);
  assert.equal(system?.caption.en, 'Design system · Reusable tokens and UI primitives');

  for (const [slot, customSrc, captionEn] of [
    ['final-1', '/assets/aistudio/Final_screen_01___Qa3aa_primary_view_9b8abbaf.jpg', 'Final screen 01 · Qa3aa primary view'],
    ['final-2', '/assets/aistudio/Designing_mobile_UI_showcase_card_9ad25546_4265baef.jpg', 'Final screen 02 · Qa3aa detail workflow'],
    ['final-3', '/assets/aistudio/Final_screen_03___Qa3aa_responsive_state_ae1f87d4.jpg', 'Final screen 03 · Qa3aa responsive state'],
  ] as const) {
    const item = getMediaSlot('qa3aa', slot);
    assert.ok(item, `Qa3aa ${slot} must exist`);
    assert.equal(item.customSrc, customSrc);
    assert.equal(item.width, 1600);
    assert.equal(item.height, 1000);
    assert.equal(item.imageFit, 'contain');
    assert.equal(item.surfaceVariant, 'light');
    assert.equal(item.surfaceBg, '#F8F7F3');
    assert.equal(item.hoverScale, '1.02');
    assert.equal(item.caption.en, captionEn);
  }

});

test('43 · Skills Bank all 10 case study media slots and Home More Work cover use exact attached assets, framing, and captions', () => {
  const skillsBankMedia = getProjectMedia('skills-bank');
  assert.deepEqual(
    skillsBankMedia.map((m) => m.slot),
    [
      'hero',
      'before',
      'decision-1',
      'decision-2',
      'decision-3',
      'flow',
      'system',
      'final-1',
      'final-2',
      'final-3',
    ]
  );

  const hero = getMediaSlot('skills-bank', 'hero');
  assert.equal(hero?.customSrc, '/assets/aistudio/Hero_section_f84a0250.jpg');
  assert.equal(hero?.width, 1600);
  assert.equal(hero?.height, 900);
  assert.equal(hero?.caption.en, 'Hero frame · Skills Bank (Training)');
  assert.equal(hero?.hoverScale, '1.02');
  assert.equal(getProjectBySlug('skills-bank')?.coverImage, '/assets/aistudio/Hero_section_f84a0250.jpg');

  const before = getMediaSlot('skills-bank', 'before');
  assert.equal(before?.customSrc, '/assets/aistudio/02_context_problem_framing_aa819b6e.jpg');
  assert.equal(before?.width, 1600);
  assert.equal(before?.height, 900);
  assert.equal(before?.caption.en, 'Problem framing · Skills Bank scope and user structure');

  const decision1 = getMediaSlot('skills-bank', 'decision-1');
  assert.equal(decision1?.customSrc, '/assets/aistudio/03_decision_01_workflow_cc09d3bf.jpg');
  assert.equal(decision1?.width, 1600);
  assert.equal(decision1?.height, 900);
  assert.equal(decision1?.caption.en, 'Decision 01 · Primary workflow architecture');

  for (const [slot, customSrc, captionEn] of [
    [
      'decision-2',
      '/assets/aistudio/decesion2_primary_workflow_f95e7ef5.jpg',
      'Decision 02 · Information hierarchy and navigation',
    ],
    [
      'decision-3',
      '/assets/aistudio/05_decision_03_consistency_d03f0d3e.jpg',
      'Decision 03 · Component consistency across states',
    ],
  ] as const) {
    const item = getMediaSlot('skills-bank', slot);
    assert.ok(item, `Skills Bank ${slot} must exist`);
    assert.equal(item.customSrc, customSrc);
    assert.equal(item.width, 1600);
    assert.equal(item.height, 1200);
    assert.equal(item.imageFit, 'contain');
    assert.equal(item.imagePaddingClass, 'p-3');
    assert.equal(item.surfaceVariant, 'light');
    assert.equal(item.surfaceBg, '#F8FAFC');
    assert.equal(item.hoverScale, '1.02');
    assert.equal(item.expandBackdrop, 'frosted');
    assert.equal(item.caption.en, captionEn);
  }

  const flow = getMediaSlot('skills-bank', 'flow');
  assert.equal(flow?.customSrc, '/assets/aistudio/06_user_flow_journeys_eb701da3.jpg');
  assert.equal(flow?.width, 1600);
  assert.equal(flow?.height, 900);
  assert.equal(flow?.caption.en, 'User flow · Core Skills Bank journeys');

  const system = getMediaSlot('skills-bank', 'system');
  assert.equal(system?.customSrc, '/assets/aistudio/07_design_system_613f50c2.jpg');
  assert.equal(system?.width, 1600);
  assert.equal(system?.height, 900);
  assert.equal(system?.caption.en, 'Design system · Reusable tokens and UI primitives');

  for (const [slot, customSrc, captionEn] of [
    ['final-1', '/assets/aistudio/08_final_01_f66aa9c5.jpg', 'Final screen 01 · Skills Bank primary view'],
    ['final-2', '/assets/aistudio/09_final_02_d404e4a3.jpg', 'Final screen 02 · Skills Bank detail workflow'],
    ['final-3', '/assets/aistudio/10_final_03_1b9b17bd.jpg', 'Final screen 03 · Skills Bank responsive state'],
  ] as const) {
    const item = getMediaSlot('skills-bank', slot);
    assert.ok(item, `Skills Bank ${slot} must exist`);
    assert.equal(item.customSrc, customSrc);
    assert.equal(item.width, 1600);
    assert.equal(item.height, 1000);
    assert.equal(item.imageFit, undefined);
    assert.equal(item.surfaceVariant, 'light');
    assert.equal(item.surfaceBg, '#F8FAFC');
    assert.equal(item.hoverScale, '1.02');
    assert.equal(item.expandBackdrop, 'frosted');
    assert.equal(item.caption.en, captionEn);
  }

  // Wessam #F8FAFC contain slots retain default p-4 padding
  assert.equal(getMediaSlot('wessam', 'decision-2')?.imagePaddingClass, undefined);
});

test('44 · PEIP all 10 case study media slots and Home More Work cover use exact attached assets, framing, and captions', () => {
  const peipMedia = getProjectMedia('peip');
  assert.deepEqual(
    peipMedia.map((m) => m.slot),
    [
      'hero',
      'before',
      'decision-1',
      'decision-2',
      'decision-3',
      'flow',
      'system',
      'final-1',
      'final-2',
      'final-3',
    ]
  );

  const hero = getMediaSlot('peip', 'hero');
  assert.equal(hero?.customSrc, '/src/assets/images/peip_editorial_hero_1797378266244.jpg');
  assert.equal(hero?.width, 1600);
  assert.equal(hero?.height, 900);
  assert.equal(hero?.caption.en, 'Hero frame · PEIP (Healthcare)');
  assert.equal(hero?.hoverScale, '1.02');
  assert.equal(
    getProjectBySlug('peip')?.coverImage,
    '/assets/aistudio/Healthcare_product_showcase_UI_d__e765791d_2K_b91f482a.jpg'
  );

  const before = getMediaSlot('peip', 'before');
  assert.equal(before?.customSrc, '/assets/aistudio/02_context_problem_framing__1__447af9fd.jpg');
  assert.equal(before?.width, 1600);
  assert.equal(before?.height, 900);
  assert.equal(before?.caption.en, 'Problem framing · PEIP scope and user structure');

  const decision1 = getMediaSlot('peip', 'decision-1');
  assert.equal(decision1?.customSrc, '/assets/aistudio/Creating_PEIP_UX_showcase_graphic_37537a42_f457593f.jpg');
  assert.equal(decision1?.width, 1600);
  assert.equal(decision1?.height, 900);
  assert.equal(decision1?.caption.en, 'Decision 01 · Primary workflow architecture');

  for (const [slot, customSrc, captionEn] of [
    [
      'decision-2',
      '/assets/aistudio/Creating_UX_showcase_graphic_b884fd64_cdb7bab5.jpg',
      'Decision 02 · Information hierarchy and navigation',
    ],
    [
      'decision-3',
      '/assets/aistudio/Create_UX_showcase_graphic_939178a2_ae17b0d3.jpg',
      'Decision 03 · Component consistency across states',
    ],
  ] as const) {
    const item = getMediaSlot('peip', slot);
    assert.ok(item, `PEIP ${slot} must exist`);
    assert.equal(item.customSrc, customSrc);
    assert.equal(item.width, 1600);
    assert.equal(item.height, 1200);
    assert.equal(item.imageFit, 'contain');
    assert.equal(item.imagePaddingClass, 'p-3');
    assert.equal(item.surfaceVariant, 'light');
    assert.equal(item.surfaceBg, '#F8FAFC');
    assert.equal(item.hoverScale, '1.02');
    assert.equal(item.expandBackdrop, 'frosted');
    assert.equal(item.caption.en, captionEn);
  }

  const flow = getMediaSlot('peip', 'flow');
  assert.equal(flow?.customSrc, '/assets/aistudio/06_user_flow_journeys__1__6de50ef6.jpg');
  assert.equal(flow?.width, 1600);
  assert.equal(flow?.height, 900);
  assert.equal(flow?.caption.en, 'User flow · Core PEIP journeys');

  const system = getMediaSlot('peip', 'system');
  assert.equal(system?.customSrc, '/assets/aistudio/Design_system_layout_sheet_f16bafc1_6c6da289.jpg');
  assert.equal(system?.width, 1600);
  assert.equal(system?.height, 900);
  assert.equal(system?.caption.en, 'Design system · Reusable tokens and UI primitives');

  for (const [slot, customSrc, captionEn] of [
    ['final-1', '/assets/aistudio/Create_web_UI_showcase_card_17548f7a_21678f2c.jpg', 'Final screen 01 · PEIP primary view'],
    ['final-2', '/assets/aistudio/Create_web_UI_showcase_card_a7823445_d05738a7.jpg', 'Final screen 02 · PEIP detail workflow'],
    ['final-3', '/assets/aistudio/UI_showcase_card_displaying_iPhones_e2014fff_c11ad74f.jpg', 'Final screen 03 · PEIP responsive state'],
  ] as const) {
    const item = getMediaSlot('peip', slot);
    assert.ok(item, `PEIP ${slot} must exist`);
    assert.equal(item.customSrc, customSrc);
    assert.equal(item.width, 1600);
    assert.equal(item.height, 1000);
    assert.equal(item.imageFit, 'contain');
    assert.equal(item.imagePaddingClass, 'p-0');
    assert.equal(item.surfaceVariant, 'light');
    assert.equal(item.surfaceBg, '#F8FAFC');
    assert.equal(item.hoverScale, '1.02');
    assert.equal(item.expandBackdrop, 'frosted');
    assert.equal(item.caption.en, captionEn);
  }

});

test('45 · Vocacy all 10 case study media slots use exact uploaded assets, framing, and captions while keeping Home cover untouched', () => {
  const vocacyMedia = getProjectMedia('vocacy');
  assert.deepEqual(
    vocacyMedia.map((m) => m.slot),
    [
      'hero',
      'before',
      'decision-1',
      'decision-2',
      'decision-3',
      'flow',
      'system',
      'final-1',
      'final-2',
      'final-3',
    ]
  );

  const hero = getMediaSlot('vocacy', 'hero');
  assert.equal(hero?.customSrc, '/assets/aistudio/Creating_website_UI_presentation__c202f38d_2K_2d83c7ce.jpg');
  assert.equal(hero?.width, 1600);
  assert.equal(hero?.height, 900);
  assert.equal(hero?.caption.en, 'Hero frame · Vocacy (Corporate L&D)');
  assert.equal(hero?.hoverScale, '1.02');
  assert.equal(getProjectBySlug('vocacy')?.coverImage, '/assets/aistudio/Vocacy-Website_Homepage_0aac5831.jpg');

  const before = getMediaSlot('vocacy', 'before');
  assert.equal(before?.customSrc, '/assets/aistudio/Edit_presentation_slide_logos_4d911a60_2K_e939197e.jpg');
  assert.equal(before?.width, 1600);
  assert.equal(before?.height, 900);
  assert.equal(before?.caption.en, 'Problem framing · Vocacy scope and user structure');

  const decision1 = getMediaSlot('vocacy', 'decision-1');
  assert.equal(decision1?.customSrc, '/assets/aistudio/Edit_presentation_slide_logos_an__1cc85b7c_2K_2e8abe18.jpg');
  assert.equal(decision1?.width, 1600);
  assert.equal(decision1?.height, 900);
  assert.equal(decision1?.decisionLabel?.en, 'Core structure maps directly to user roles');
  assert.equal(decision1?.caption.en, 'Decision 01 · Primary workflow architecture');

  for (const [slot, customSrc, captionEn] of [
    [
      'decision-2',
      '/assets/aistudio/Create_UI_comparison_showcase_18a773fe_2K_8fe896ca.jpg',
      'Decision 02 · Information hierarchy and navigation',
    ],
    [
      'decision-3',
      '/assets/aistudio/Creating_UI_component_states_sho__5848c385_2K_8edf4397.jpg',
      'Decision 03 · Component consistency across states',
    ],
  ] as const) {
    const item = getMediaSlot('vocacy', slot);
    assert.ok(item, `Vocacy ${slot} must exist`);
    assert.equal(item.customSrc, customSrc);
    assert.equal(item.width, 1600);
    assert.equal(item.height, 900);
    assert.equal(item.imageFit, undefined);
    assert.equal(item.surfaceVariant, 'light');
    assert.equal(item.surfaceBg, '#F8FAFC');
    assert.equal(item.hoverScale, '1.02');
    assert.equal(item.expandBackdrop, 'frosted');
    assert.equal(item.caption.en, captionEn);
  }

  const flow = getMediaSlot('vocacy', 'flow');
  assert.equal(flow?.customSrc, '/assets/aistudio/Create_B2B_user_flow_diagram_6fc386ca_2K_6a7261a1.jpg');
  assert.equal(flow?.width, 1600);
  assert.equal(flow?.height, 900);
  assert.equal(flow?.caption.en, 'User flow · Core Vocacy journeys');

  const system = getMediaSlot('vocacy', 'system');
  assert.equal(system?.customSrc, '/assets/aistudio/Create_Vocacy_design_system_slide_3431caba_2K_cbbb2944.jpg');
  assert.equal(system?.width, 1600);
  assert.equal(system?.height, 900);
  assert.equal(system?.caption.en, 'Design system · Reusable tokens and UI primitives');

  for (const [slot, customSrc, captionEn] of [
    ['final-1', '/assets/aistudio/UI_presentation_mockup_of_Vocacy_864b145d_2K_ee9fc392.jpg', 'Final screen 01 · Vocacy primary view'],
    ['final-2', '/assets/aistudio/Create_UI_comparison_showcase_78b00943_2K_b0b6b2c3.jpg', 'Final screen 02 · Vocacy detail workflow'],
    ['final-3', '/assets/aistudio/Vocacy_UI_presentation_mockup_6a55f805_2K__1__d2a78461.jpg', 'Final screen 03 · Vocacy responsive state'],
  ] as const) {
    const item = getMediaSlot('vocacy', slot);
    assert.ok(item, `Vocacy ${slot} must exist`);
    assert.equal(item.customSrc, customSrc);
    assert.equal(item.width, 1600);
    assert.equal(item.height, 900);
    assert.equal(item.imageFit, undefined);
    assert.equal(item.surfaceVariant, 'light');
    assert.equal(item.surfaceBg, '#F8FAFC');
    assert.equal(item.hoverScale, '1.02');
    assert.equal(item.expandBackdrop, 'frosted');
    assert.equal(item.caption.en, captionEn);
  }

});

test('46 · Intelligencia maps all 10 uploaded dark neural assets with equal 16:9 card sizing for Decision 02 & Decision 03 while keeping Home cover untouched', () => {
  const intelMedia = getProjectMedia('intelligencia');
  assert.deepEqual(
    intelMedia.map((m) => m.slot),
    [
      'hero',
      'before',
      'decision-1',
      'decision-2',
      'decision-3',
      'flow',
      'system',
      'final-1',
      'final-2',
      'final-3',
    ]
  );

  const hero = getMediaSlot('intelligencia', 'hero');
  assert.equal(hero?.customSrc, '/assets/aistudio/Intelligencia_UI_presentation_he__19c33479_2K_9f0edf55.jpg');
  assert.equal(hero?.width, 1600);
  assert.equal(hero?.height, 900);
  assert.equal(hero?.surfaceVariant, 'dark');
  assert.equal(hero?.surfaceBg, '#111010');
  assert.equal(hero?.hoverScale, '1.02');
  assert.equal(hero?.caption.en, 'Hero frame · Intelligencia (IT solutions)');
  assert.equal(getProjectBySlug('intelligencia')?.coverImage, '/assets/aistudio/Intellgancia_UI_Presenationos_3255147f.jpg');

  const before = getMediaSlot('intelligencia', 'before');
  assert.equal(before?.customSrc, '/assets/aistudio/UX_strategy_diagram_slide_design_ae5dd972_2K_3d4353ac.jpg');
  assert.equal(before?.width, 1600);
  assert.equal(before?.height, 900);
  assert.equal(before?.surfaceVariant, 'dark');
  assert.equal(before?.surfaceBg, '#111010');
  assert.equal(before?.hoverScale, '1.02');
  assert.equal(before?.caption.en, 'Problem framing · Intelligencia scope and user structure');

  const decision1 = getMediaSlot('intelligencia', 'decision-1');
  assert.equal(decision1?.customSrc, '/assets/aistudio/Designing_IT_services_architectu__5910c765_2K_fdb63b0e.jpg');
  assert.equal(decision1?.width, 1600);
  assert.equal(decision1?.height, 900);
  assert.equal(decision1?.decisionLabel?.en, 'Core structure maps directly to user roles');
  assert.equal(decision1?.caption.en, 'Decision 01 · Primary workflow architecture');

  const decision2 = getMediaSlot('intelligencia', 'decision-2');
  assert.equal(decision2?.customSrc, '/assets/aistudio/Interface_anatomy_showcase_of_In__7b168a17_2K_4c288048.jpg');
  assert.equal(decision2?.width, 1600);
  assert.equal(decision2?.height, 900);
  assert.equal(decision2?.imageFit, undefined);
  assert.equal(decision2?.surfaceVariant, 'dark');
  assert.equal(decision2?.surfaceBg, '#111010');
  assert.equal(decision2?.hoverScale, '1.02');
  assert.equal(decision2?.expandBackdrop, 'frosted');
  assert.equal(decision2?.decisionLabel?.en, 'Clear hierarchy keeps primary actions visible');
  assert.equal(decision2?.caption.en, 'Decision 02 · Information hierarchy and navigation');

  const decision3 = getMediaSlot('intelligencia', 'decision-3');
  assert.equal(decision3?.customSrc, '/assets/aistudio/UI_component_states_matrix_design_29870485_2K_c5a0bfcd.jpg');
  assert.equal(decision3?.width, 1600);
  assert.equal(decision3?.height, 900);
  assert.equal(decision3?.imageFit, undefined);
  assert.equal(decision3?.surfaceVariant, 'dark');
  assert.equal(decision3?.surfaceBg, '#111010');
  assert.equal(decision3?.hoverScale, '1.02');
  assert.equal(decision3?.expandBackdrop, 'frosted');
  assert.equal(decision3?.decisionLabel?.en, 'States stay consistent across screens');
  assert.equal(decision3?.caption.en, 'Decision 03 · Component consistency across states');

  const flow = getMediaSlot('intelligencia', 'flow');
  assert.equal(flow?.customSrc, '/assets/aistudio/Create_B2B_user_flow_diagram_5bcf8382_2K_6b64034c.jpg');
  assert.equal(flow?.width, 1600);
  assert.equal(flow?.height, 900);
  assert.equal(flow?.surfaceVariant, 'dark');
  assert.equal(flow?.surfaceBg, '#111010');
  assert.equal(flow?.hoverScale, '1.02');
  assert.equal(flow?.caption.en, 'User flow · Core Intelligencia journeys');

  const system = getMediaSlot('intelligencia', 'system');
  assert.equal(system?.customSrc, '/assets/aistudio/Design_system_showcase_slide_cre__eb755911_2K_ad353f0e.jpg');
  assert.equal(system?.width, 1600);
  assert.equal(system?.height, 900);
  assert.equal(system?.caption.en, 'Design system · Reusable tokens and UI primitives');

  for (const [slot, customSrc, captionEn] of [
    ['final-1', '/assets/aistudio/Create_Intelligencia_UI_presenta__073aad4d_2K_1a30d8e1.jpg', 'Final screen 01 · Intelligencia primary view'],
    ['final-2', '/assets/aistudio/Create_UI_presentation_mockup_e0829daf_2K_18ebf5bc.jpg', 'Final screen 02 · Intelligencia detail workflow'],
    ['final-3', '/assets/aistudio/Creating_cross-device_UI_present__5b166402_2K_3c07bca7.jpg', 'Final screen 03 · Intelligencia responsive state'],
  ] as const) {
    const item = getMediaSlot('intelligencia', slot);
    assert.ok(item, `Intelligencia ${slot} must exist`);
    assert.equal(item.customSrc, customSrc);
    assert.equal(item.width, 1600);
    assert.equal(item.height, 900);
    assert.equal(item.surfaceVariant, 'dark');
    assert.equal(item.surfaceBg, '#111010');
    assert.equal(item.hoverScale, '1.02');
    assert.equal(item.expandBackdrop, 'frosted');
    assert.equal(item.caption.en, captionEn);
  }

  for (const item of intelMedia) {
    assert.ok(item.customSrc, `intelligencia ${item.slot} must have customSrc`);
  }

});

test('47 · JeddahDerm maps all 10 uploaded assets to exact case study slots with balanced 16:9 Decision 02/03 framing while keeping Home cover untouched', () => {
  const jeddahMedia = getProjectMedia('jeddahderm');
  assert.deepEqual(
    jeddahMedia.map((m) => m.slot),
    [
      'hero',
      'before',
      'decision-1',
      'decision-2',
      'decision-3',
      'flow',
      'system',
      'final-1',
      'final-2',
      'final-3',
    ]
  );

  const hero = getMediaSlot('jeddahderm', 'hero');
  assert.equal(hero?.customSrc, '/assets/aistudio/JeddaDerm_conference_website_UI___2be0fc68_2K_f4ad0fe1.jpg');
  assert.equal(hero?.width, 1600);
  assert.equal(hero?.height, 900);
  assert.equal(hero?.surfaceVariant, 'light');
  assert.equal(hero?.rounded, true);
  assert.equal(hero?.caption.en, 'Hero frame · Jeddah Dermatology & Cosmetics Conference (Medical events)');
  assert.equal(getProjectBySlug('jeddahderm')?.coverImage, '/assets/aistudio/Jeddahderm_d970f674.jpg');
  assert.equal(
    getProjectBySlug('jeddahderm')?.thumbnailImage,
    '/assets/aistudio/edit-the-first-presentation-image-jeddaderm-dermat_5f434835.webp'
  );

  const before = getMediaSlot('jeddahderm', 'before');
  assert.equal(before?.customSrc, '/assets/aistudio/Create_UX_strategy_diagram_slide_c754ccf9_2K_f20f52c8.jpg');
  assert.equal(before?.caption.en, 'Problem framing · Jeddah Dermatology & Cosmetics Conference scope and user structure');

  const decision1 = getMediaSlot('jeddahderm', 'decision-1');
  assert.equal(decision1?.customSrc, '/assets/aistudio/Information_architecture_slide_d__7ba8d68f_2K_97f08bf0.jpg');
  assert.equal(decision1?.decisionLabel?.en, 'Core structure maps directly to user roles');
  assert.equal(decision1?.caption.en, 'Decision 01 · Primary workflow architecture');

  for (const [slot, customSrc, labelEn, captionEn] of [
    [
      'decision-2',
      '/assets/aistudio/UI_annotation_showcase_design_ea77fc9a_2K_41d39a0a.jpg',
      'Clear hierarchy keeps primary actions visible',
      'Decision 02 · Information hierarchy and navigation',
    ],
    [
      'decision-3',
      '/assets/aistudio/Create_UI_component_states_matrix_8203da42_2K_5a1b5d31.jpg',
      'States stay consistent across screens',
      'Decision 03 · Component consistency across states',
    ],
  ] as const) {
    const item = getMediaSlot('jeddahderm', slot);
    assert.ok(item, `JeddahDerm ${slot} must exist`);
    assert.equal(item.customSrc, customSrc);
    assert.equal(item.width, 1600);
    assert.equal(item.height, 900);
    assert.equal(item.imageFit, undefined);
    assert.equal(item.surfaceVariant, 'light');
    assert.equal(item.surfaceBg, '#F8FAFC');
    assert.equal(item.hoverScale, '1.02');
    assert.equal(item.expandBackdrop, 'frosted');
    assert.equal(item.decisionLabel?.en, labelEn);
    assert.equal(item.caption.en, captionEn);
  }

  const flow = getMediaSlot('jeddahderm', 'flow');
  assert.equal(flow?.customSrc, '/assets/aistudio/User_flow_diagram_slide_f671e3b4_2K_19d0cf53.jpg');
  assert.equal(flow?.caption.en, 'User flow · Core Jeddah Dermatology & Cosmetics Conference journeys');

  const system = getMediaSlot('jeddahderm', 'system');
  assert.equal(system?.customSrc, '/assets/aistudio/Create_design_system_showcase_slide_c5089692_2K_0adc5d1e.jpg');
  assert.equal(system?.caption.en, 'Design system · Reusable tokens and UI primitives');

  for (const [slot, customSrc, captionEn] of [
    ['final-1', '/assets/aistudio/JeddahDerm_desktop_homepage_UI_m__134a10ee_2K_909f70fe.jpg', 'Final screen 01 · Jeddah Dermatology & Cosmetics Conference primary view'],
    ['final-2', '/assets/aistudio/JeddahDerm_UI_presentation_mockup_21b4bcfe_2K_8a61361a.jpg', 'Final screen 02 · Jeddah Dermatology & Cosmetics Conference detail workflow'],
    ['final-3', '/assets/aistudio/Responsive_conference_website_UI__f3e9afbd_2K_ccc2187b.jpg', 'Final screen 03 · Jeddah Dermatology & Cosmetics Conference responsive state'],
  ] as const) {
    const item = getMediaSlot('jeddahderm', slot);
    assert.ok(item, `JeddahDerm ${slot} must exist`);
    assert.equal(item.customSrc, customSrc);
    assert.equal(item.width, 1600);
    assert.equal(item.height, 900);
    assert.equal(item.caption.en, captionEn);
  }

});

test('Skills Bank Home Page card uses dedicated thumbnailImage while keeping /work/skills-bank hero unchanged', () => {
  const skillsBank = getProjectBySlug('skills-bank');
  assert.ok(skillsBank, 'skills-bank project must exist');
  assert.equal(
    skillsBank.thumbnailImage,
    '/assets/aistudio/Hero_section__2__489f19c7.jpg'
  );
  assert.equal(
    skillsBank.coverImage,
    '/assets/aistudio/Hero_section_f84a0250.jpg'
  );

  const hero = getMediaSlot('skills-bank', 'hero');
  assert.equal(hero?.customSrc, '/assets/aistudio/Hero_section_f84a0250.jpg');
  assert.equal(getProjectBySlug('peip')?.thumbnailImage, undefined);
});

test('49 · Mixed Miles maps all 10 uploaded case study images with uniform 4:3 final screens while preserving Home cover and decoupled thumbnail', () => {
  const mixedMedia = getProjectMedia('mixed-miles');
  assert.deepEqual(
    mixedMedia.map((m) => m.slot),
    [
      'hero',
      'decision-1',
      'decision-2',
      'system',
      'final-1',
      'final-2',
      'final-3',
      'final-4',
      'final-5',
      'final-6',
    ]
  );

  assert.equal(
    getMediaSlot('mixed-miles', 'hero')?.customSrc,
    '/assets/aistudio/Creating_UI_presentation_hero_ba__18af751f_2K_9d0d2453.jpg'
  );
  assert.equal(
    getMediaSlot('mixed-miles', 'decision-1')?.customSrc,
    '/assets/aistudio/Mobile_UX_access_rule_comparison_12dbb73f_2K_164109f5.jpg'
  );
  assert.equal(
    getMediaSlot('mixed-miles', 'decision-1')?.caption.en,
    'Decision 01 · Event detail states: Join Now, Request to Join, Where it is (Locked), Identity Verification Needed'
  );
  assert.equal(
    getMediaSlot('mixed-miles', 'decision-2')?.customSrc,
    '/assets/aistudio/Create_mobile_UX_flow_presentation_c593a455_2K_a0920448.jpg'
  );
  assert.equal(
    getMediaSlot('mixed-miles', 'system')?.customSrc,
    '/assets/aistudio/Design_system_showcase_slide_cre__d6468dbf_2K_1f35a8ad.jpg'
  );

  for (const [slot, customSrc, captionEn, expectedFit] of [
    ['final-1', '/assets/aistudio/Mobile_UI_presentation_mockup_d6da33aa_2K_1a1e72ed.jpg', 'Final 01 · Splash and onboarding', undefined],
    ['final-2', '/assets/aistudio/Mobile_UI_presentation_mockup_di__b4a6af30_2K_003f2da4.jpg', 'Final 02 · Sign up and OTP', undefined],
    ['final-3', '/assets/aistudio/Mobile_UI_presentation_mockup_d7286ce4_2K_03544353.jpg', 'Final 03 · Profile setup', undefined],
    ['final-4', '/assets/aistudio/Mixed_Miles_UI_presentation_mockup_34a90ab4_2K_87aee8ea.jpg', 'Final 04 · Explore', undefined],
    ['final-5', '/assets/aistudio/Membership_subscription_plans_UI__66211333_2K_7172f7f2.jpg', 'Final 05 · Subscription plans', undefined],
    ['final-6', '/assets/aistudio/Mobile_UI_ticket_presentation_mo__400f1751_2K_0208205a.jpg', 'Final 06 · Ticket', 'contain'],
  ] as const) {
    const item = getMediaSlot('mixed-miles', slot);
    assert.ok(item, `Mixed Miles ${slot} must exist`);
    assert.equal(item.customSrc, customSrc);
    assert.equal(item.width, 1600);
    assert.equal(item.height, 1200);
    assert.equal(item.imageFit, expectedFit);
    assert.equal(item.caption.en, captionEn);
  }

  assert.equal(
    getProjectBySlug('mixed-miles')?.coverImage,
    '/assets/aistudio/Wessam_Portfolio_Cover__3__f26a5561.png'
  );
  assert.equal(
    getProjectBySlug('mixed-miles')?.thumbnailImage,
    '/assets/aistudio/Mobile_UI_presentation_showcase___6dfd6f76_2K_cddf4c2b.jpg'
  );
});

test('50 · Smart Shopping maps all 10 uploaded assets to exact case study slots with balanced 16:9 Decision 02/03 and uniform 4:3 final screens while keeping Home cover untouched', () => {
  const smartShoppingMedia = getProjectMedia('smart-shopping');
  assert.deepEqual(
    smartShoppingMedia.map((m) => m.slot),
    [
      'hero',
      'before',
      'decision-1',
      'decision-2',
      'decision-3',
      'flow',
      'system',
      'final-1',
      'final-2',
      'final-3',
    ]
  );

  const hero = getMediaSlot('smart-shopping', 'hero');
  assert.equal(hero?.customSrc, '/assets/aistudio/create-a-bold-modern-169-mobile-ui-presentation-he_f0856ce5.webp');
  assert.equal(hero?.width, 1600);
  assert.equal(hero?.height, 900);
  assert.equal(hero?.rounded, true);
  assert.equal(hero?.caption.en, 'Hero frame · Smart Shopping (Retail)');
  assert.equal(
    getProjectBySlug('smart-shopping')?.thumbnailImage,
    '/assets/aistudio/create-a-bold-clean-high-contrast-32-portfolio-thu_e775634b.webp'
  );
  assert.equal(getProjectBySlug('smart-shopping')?.coverImage, '/assets/aistudio/Container_61173e2a.jpg');

  const before = getMediaSlot('smart-shopping', 'before');
  assert.equal(before?.customSrc, '/assets/aistudio/02___Context___Problem_Framing___Mall_Shopper_Ecosystem_b7a44b42.jpg');
  assert.equal(before?.width, 1600);
  assert.equal(before?.height, 900);
  assert.equal(before?.rounded, true);
  assert.equal(before?.caption.en, 'Problem framing · Smart Shopping scope and user structure');

  const decision1 = getMediaSlot('smart-shopping', 'decision-1');
  assert.equal(decision1?.customSrc, '/assets/aistudio/create-a-crisp-169-ux-information-architecture-sho_d7aa5005.webp');
  assert.equal(decision1?.width, 1600);
  assert.equal(decision1?.height, 900);
  assert.equal(decision1?.decisionLabel?.en, 'Core structure maps directly to user roles');
  assert.equal(decision1?.caption.en, 'Decision 01 · Primary workflow architecture');

  for (const [slot, customSrc, labelEn, captionEn] of [
    [
      'decision-2',
      '/assets/aistudio/create-an-editorial-169-ui-annotation-showcase-tit_b1aac075.webp',
      'Clear hierarchy keeps primary actions visible',
      'Decision 02 · Information hierarchy and navigation',
    ],
    [
      'decision-3',
      '/assets/aistudio/05___Decision_03___Component_Consistency_Across_States_db1be216.jpg',
      'States stay consistent across screens',
      'Decision 03 · Component consistency across states',
    ],
  ] as const) {
    const item = getMediaSlot('smart-shopping', slot);
    assert.ok(item, `Smart Shopping ${slot} must exist`);
    assert.equal(item.customSrc, customSrc);
    assert.equal(item.width, 1600);
    assert.equal(item.height, 900);
    assert.equal(item.imageFit, undefined);
    assert.equal(item.surfaceVariant, 'light');
    assert.equal(item.surfaceBg, '#F8FAFC');
    assert.equal(item.hoverScale, '1.02');
    assert.equal(item.expandBackdrop, 'frosted');
    assert.equal(item.decisionLabel?.en, labelEn);
    assert.equal(item.caption.en, captionEn);
  }

  const flow = getMediaSlot('smart-shopping', 'flow');
  assert.equal(flow?.customSrc, '/assets/aistudio/create-a-wide-executive-169-ux-user-flow-diagram-s_6f7ee0be.webp');
  assert.equal(flow?.width, 1600);
  assert.equal(flow?.height, 900);
  assert.equal(flow?.rounded, true);
  assert.equal(flow?.caption.en, 'User flow · Core Smart Shopping journeys');

  const system = getMediaSlot('smart-shopping', 'system');
  assert.equal(system?.customSrc, '/assets/aistudio/create-a-comprehensive-editorial-169-design-system_2ae80651.webp');
  assert.equal(system?.width, 1600);
  assert.equal(system?.height, 900);
  assert.equal(system?.rounded, true);
  assert.equal(system?.caption.en, 'Design system · Reusable tokens and UI primitives');

  for (const [slot, customSrc, captionEn] of [
    ['final-1', '/assets/aistudio/create-a-clean-ultra-sharp-43-mobile-ui-presentati_981831f7.webp', 'Final screen 01 · Smart Shopping primary view'],
    ['final-2', '/assets/aistudio/create-final-screen-02-for-navigation-in-the-same_c8ae5d1f.webp', 'Final screen 02 · Smart Shopping detail workflow'],
    ['final-3', '/assets/aistudio/create-a-clean-ultra-sharp-43-mobile-ui-presentati__2__15e241c6.webp', 'Final screen 03 · Smart Shopping responsive state'],
  ] as const) {
    const item = getMediaSlot('smart-shopping', slot);
    assert.ok(item, `Smart Shopping ${slot} must exist`);
    assert.equal(item.customSrc, customSrc);
    assert.equal(item.width, 1600);
    assert.equal(item.height, 1200);
    assert.equal(item.imageFit, undefined);
    assert.equal(item.surfaceVariant, 'light');
    assert.equal(item.surfaceBg, '#F8FAFC');
    assert.equal(item.hoverScale, '1.02');
    assert.equal(item.expandBackdrop, 'frosted');
    assert.equal(item.caption.en, captionEn);
  }

  for (const item of smartShoppingMedia) {
    assert.ok(item.customSrc, `smart-shopping ${item.slot} must have customSrc`);
  }
});

test('51 · Petarea maps all 10 uploaded admin panel assets to exact slots with balanced 16:9 Decision 02/03 and uniform 4:3 final screens while keeping Home cover untouched', () => {
  const petareaMedia = getProjectMedia('petarea');
  assert.deepEqual(
    petareaMedia.map((m) => m.slot),
    [
      'hero',
      'before',
      'decision-1',
      'decision-2',
      'decision-3',
      'flow',
      'system',
      'final-1',
      'final-2',
      'final-3',
    ]
  );

  const hero = getMediaSlot('petarea', 'hero');
  assert.equal(hero?.customSrc, '/assets/aistudio/hero_image_ee17d06e.webp');
  assert.equal(hero?.width, 1600);
  assert.equal(hero?.height, 900);
  assert.equal(hero?.rounded, true);
  assert.equal(hero?.caption.en, 'Hero frame · Petarea (Pet care and e-commerce)');
  assert.equal(getProjectBySlug('petarea')?.coverImage, '/assets/aistudio/petarea_bfa07fa8.jpg');

  const before = getMediaSlot('petarea', 'before');
  assert.equal(before?.customSrc, '/assets/aistudio/edit-the-presentation-slide-inside-this-image-prob_7ad5d21c.webp');
  assert.equal(before?.width, 1600);
  assert.equal(before?.height, 900);
  assert.equal(before?.rounded, true);
  assert.equal(before?.caption.en, 'Problem framing · Petarea scope and user structure');

  const decision1 = getMediaSlot('petarea', 'decision-1');
  assert.equal(decision1?.customSrc, '/assets/aistudio/SLIDE_03___Role-Mapped_Admin_Architecture_de585066.jpg');
  assert.equal(decision1?.width, 1600);
  assert.equal(decision1?.height, 900);
  assert.equal(decision1?.decisionLabel?.en, 'Core structure maps directly to user roles');
  assert.equal(decision1?.caption.en, 'Decision 01 · Primary workflow architecture');

  for (const [slot, customSrc, labelEn, captionEn] of [
    [
      'decision-2',
      '/assets/aistudio/edit-the-presentation-slide-inside-this-image-deci_f433175e.webp',
      'Clear hierarchy keeps primary actions visible',
      'Decision 02 · Information hierarchy and navigation',
    ],
    [
      'decision-3',
      '/assets/aistudio/SLIDE_05___Admin_Component_Consistency___Table_Row_States_6ebf87cc.jpg',
      'States stay consistent across screens',
      'Decision 03 · Component consistency across states',
    ],
  ] as const) {
    const item = getMediaSlot('petarea', slot);
    assert.ok(item, `Petarea ${slot} must exist`);
    assert.equal(item.customSrc, customSrc);
    assert.equal(item.width, 1600);
    assert.equal(item.height, 900);
    assert.equal(item.imageFit, undefined);
    assert.equal(item.surfaceVariant, 'light');
    assert.equal(item.surfaceBg, '#F8FAFC');
    assert.equal(item.hoverScale, '1.02');
    assert.equal(item.expandBackdrop, 'frosted');
    assert.equal(item.decisionLabel?.en, labelEn);
    assert.equal(item.caption.en, captionEn);
  }

  const flow = getMediaSlot('petarea', 'flow');
  assert.equal(flow?.customSrc, '/assets/aistudio/create-a-wide-executive-169-ux-user-flow-diagram-s_e059f5e7.webp');
  assert.equal(flow?.width, 1600);
  assert.equal(flow?.height, 900);
  assert.equal(flow?.rounded, true);
  assert.equal(flow?.caption.en, 'User flow · Core Petarea journeys');

  const system = getMediaSlot('petarea', 'system');
  assert.equal(system?.customSrc, '/assets/aistudio/edit-the-presentation-slide-inside-this-image-admi_5e266242.webp');
  assert.equal(system?.width, 1600);
  assert.equal(system?.height, 900);
  assert.equal(system?.rounded, true);
  assert.equal(system?.caption.en, 'Design system · Reusable tokens and UI primitives');

  for (const [slot, customSrc, captionEn, expectedFit] of [
    ['final-1', '/assets/aistudio/Admin_Dashboard_UI_Mockup_38d76933_2K_2960d720.jpg', 'Final screen 01 · Petarea primary view', undefined],
    ['final-2', '/assets/aistudio/fix-the-card-title-to-confirmed-orders-and-remove_4756b3f8.webp', 'Final screen 02 · Petarea detail workflow', undefined],
    ['final-3', '/assets/aistudio/Creating_responsive_admin_presen__56358c70_2K_f3c3a72e.jpg', 'Final screen 03 · Petarea responsive state', undefined],
  ] as const) {
    const item = getMediaSlot('petarea', slot);
    assert.ok(item, `Petarea ${slot} must exist`);
    assert.equal(item.customSrc, customSrc);
    assert.equal(item.width, 1600);
    assert.equal(item.height, 1200);
    assert.equal(item.imageFit, expectedFit);
    assert.equal(item.surfaceVariant, 'light');
    assert.equal(item.surfaceBg, '#FAF4EE');
    assert.equal(item.hoverScale, '1.02');
    assert.equal(item.expandBackdrop, 'frosted');
    assert.equal(item.caption.en, captionEn);
  }

  for (const item of petareaMedia) {
    assert.ok(item.customSrc, `petarea ${item.slot} must have customSrc`);
  }
});

test('52 · Global Logistics Platform decouples 3:2 Home thumbnail and maps all 10 case study assets with equal 16:9 Decision 02/03 and full-bleed 4:3 final screens', () => {
  const logistics = getProjectBySlug('logistics');
  assert.equal(logistics?.coverImage, '/assets/aistudio/Wessam_Portfolio_Cover_32352ee5.jpg');
  assert.equal(logistics?.thumbnailImage, '/assets/aistudio/thumbnail_92adb2b8.webp');

  const media = getProjectMedia('logistics');
  assert.deepEqual(
    media.map((m) => m.slot),
    [
      'hero',
      'before',
      'decision-1',
      'decision-2',
      'decision-3',
      'flow',
      'system',
      'final-1',
      'final-2',
      'final-3',
    ]
  );

  assert.equal(getMediaSlot('logistics', 'hero')?.customSrc, '/assets/aistudio/ui_presentation_3c797693.webp');
  assert.equal(getMediaSlot('logistics', 'hero')?.width, 1600);
  assert.equal(getMediaSlot('logistics', 'hero')?.height, 900);
  assert.equal(getMediaSlot('logistics', 'before')?.customSrc, '/assets/aistudio/Unified_Logistics_Ecosystem_Overview_cb5facd9.png');
  assert.equal(getMediaSlot('logistics', 'decision-1')?.customSrc, '/assets/aistudio/Role-Mapped_Logistics_Platform_Architecture_a54dd649.png');
  assert.equal(getMediaSlot('logistics', 'flow')?.customSrc, '/assets/aistudio/create-a-wide-executive-169-ux-user-flow-diagram-s_72716ab7.webp');
  assert.equal(getMediaSlot('logistics', 'system')?.customSrc, '/assets/aistudio/create-a-comprehensive-editorial-169-design-system_05a6d2d6.webp');

  for (const [slot, customSrc] of [
    ['decision-2', '/assets/aistudio/Operational_Logistics_Dashboard_Infographic_081c0617.png'],
    ['decision-3', '/assets/aistudio/redesign-this-presentation-slide-decision-03-cross_267eda55.webp'],
  ] as const) {
    const item = getMediaSlot('logistics', slot);
    assert.ok(item, `logistics ${slot} must exist`);
    assert.equal(item.customSrc, customSrc);
    assert.equal(item.width, 1600);
    assert.equal(item.height, 900);
    assert.equal(item.imageFit, undefined);
  }

  for (const [slot, customSrc] of [
    ['final-1', '/assets/aistudio/create-a-full-bleed-43-almost-square-ui-presentati_9badc5fe.webp'],
    ['final-2', '/assets/aistudio/create-a-full-bleed-43-almost-square-ui-presentati__1__7d378c84.webp'],
    ['final-3', '/assets/aistudio/add-a-third-phone-with-order-successfully-delivere_bb7ebf45.webp'],
  ] as const) {
    const item = getMediaSlot('logistics', slot);
    assert.ok(item, `logistics ${slot} must exist`);
    assert.equal(item.customSrc, customSrc);
    assert.equal(item.width, 1600);
    assert.equal(item.height, 1200);
    assert.equal(item.imageFit, undefined);
  }

  for (const item of media) {
    assert.ok(item.customSrc, `logistics ${item.slot} must have customSrc`);
  }
});

test('53 · Banque Misr decouples 3:2 Home thumbnail and maps all 10 case study assets with equal 16:9 Decision 02/03 and full-bleed 4:3 final screens', () => {
  const banqueMisr = getProjectBySlug('banque-misr');
  assert.equal(banqueMisr?.coverImage, '/assets/aistudio/case_study_of_bank_misr__1__5be05a07.jpg');
  assert.equal(banqueMisr?.thumbnailImage, '/assets/aistudio/thumbnail_8681f849.webp');

  const media = getProjectMedia('banque-misr');
  assert.deepEqual(
    media.map((m) => m.slot),
    [
      'hero',
      'before',
      'decision-1',
      'decision-2',
      'decision-3',
      'flow',
      'system',
      'final-1',
      'final-2',
      'final-3',
    ]
  );

  assert.equal(getMediaSlot('banque-misr', 'hero')?.customSrc, '/assets/aistudio/ui_presentation_e03f4e8d.webp');
  assert.equal(getMediaSlot('banque-misr', 'hero')?.width, 1600);
  assert.equal(getMediaSlot('banque-misr', 'hero')?.height, 900);
  assert.equal(getMediaSlot('banque-misr', 'before')?.customSrc, '/assets/aistudio/remove-bottom-footer-text-for-cleaner-slide_3c4a5810.webp');
  assert.equal(getMediaSlot('banque-misr', 'decision-1')?.customSrc, '/assets/aistudio/create-a-crisp-169-ux-information-architecture-sho__1__4c620fae.webp');
  assert.equal(getMediaSlot('banque-misr', 'flow')?.customSrc, '/assets/aistudio/create-a-wide-executive-169-ux-user-flow-diagram-s_ccf573ce.webp');
  assert.equal(getMediaSlot('banque-misr', 'system')?.customSrc, '/assets/aistudio/create-a-comprehensive-editorial-169-design-system_434288e0.webp');

  for (const [slot, customSrc] of [
    ['decision-2', '/assets/aistudio/create-an-editorial-169-ui-annotation-showcase-tit_5f590cde.webp'],
    ['decision-3', '/assets/aistudio/create-a-clean-spacious-169-ui-component-states-ma_e708a57f.webp'],
  ] as const) {
    const item = getMediaSlot('banque-misr', slot);
    assert.ok(item, `banque-misr ${slot} must exist`);
    assert.equal(item.customSrc, customSrc);
    assert.equal(item.width, 1600);
    assert.equal(item.height, 900);
    assert.equal(item.imageFit, undefined);
  }

  for (const [slot, customSrc] of [
    ['final-1', '/assets/aistudio/create-a-full-bleed-43-almost-square-mobile-ui-pre_5d47f5db.webp'],
    ['final-2', '/assets/aistudio/create-a-full-bleed-43-almost-square-mobile-ui-pre__1__49c8da3f.webp'],
    ['final-3', '/assets/aistudio/create-a-full-bleed-43-almost-square-mobile-ui-pre__2__7afb3a0c.webp'],
  ] as const) {
    const item = getMediaSlot('banque-misr', slot);
    assert.ok(item, `banque-misr ${slot} must exist`);
    assert.equal(item.customSrc, customSrc);
    assert.equal(item.width, 1600);
    assert.equal(item.height, 1200);
    assert.equal(item.imageFit, undefined);
  }

  for (const item of media) {
    assert.ok(item.customSrc, `banque-misr ${item.slot} must have customSrc`);
  }
});

test('54 · Buyzo decouples Home thumbnailImage and maps all 10 high-resolution assets with equal 16:9 Decision 02/03 and full-bleed 4:3 final screens', () => {
  const buyzo = getProjectBySlug('buyzo');
  assert.ok(buyzo, 'buyzo project must exist');
  assert.equal(buyzo.business, 'B2B · E-Tendering');
  assert.equal(buyzo.year, '2025');
  assert.equal(buyzo.thumbnailImage, '/assets/aistudio/Create_Buyzo_portfolio_card_thum__55ecfd9e_2K_5d7b7235.jpg');
  assert.equal(buyzo.coverImage, undefined);
  assert.equal(buyzo.coverBorder, 'light');

  assert.deepEqual(parseRoute('/projects/buyzo', 'en'), {
    view: 'case-study',
    slug: 'buyzo',
    locale: 'en',
  });
  assert.deepEqual(parseRoute('/work/buyzo', 'en'), {
    view: 'case-study',
    slug: 'buyzo',
    locale: 'en',
  });

  const cs = getCaseStudyContent(buyzo);
  assert.equal(cs.subtitle?.en, 'Designing a Connected Tender Management Experience');
  assert.equal(cs.metaOverrides?.business?.en, 'B2B Procurement / E-Tendering');
  assert.equal(cs.metaOverrides?.role?.en, 'Product Designer');
  assert.equal(cs.metaOverrides?.platforms?.en, 'Web Platform & Mobile Application');
  assert.equal(cs.outcomeNotice.en, 'These are intended product benefits based on the designed experience, not measured post-launch results.');

  const expectedAssets: Record<string, string> = {
    hero: '/assets/aistudio/UI_Presentation_bd201717.webp',
    before: '/assets/aistudio/make-header-single-line-smaller-and-fade-watermark_6216fa64.webp',
    'decision-1': '/assets/aistudio/create-a-crisp-169-ux-information-architecture-sho_4eccffb4.webp',
    'decision-2': '/assets/aistudio/create-an-editorial-169-ui-annotation-showcase-tit_1413736f.webp',
    'decision-3': '/assets/aistudio/create-a-clean-spacious-169-ui-workflow-showcase-t_92fe6e26.webp',
    flow: '/assets/aistudio/Create_tender_lifecycle_diagram___f19e37d4_eb6ed2f1.jpg',
    system: '/assets/aistudio/create-a-comprehensive-editorial-169-design-system_fedabbf9.webp',
    'final-1': '/assets/aistudio/create-a-full-bleed-43-almost-square-ui-presentati__1__e9ad46ed.webp',
    'final-2': '/assets/aistudio/create-a-full-bleed-43-almost-square-ui-presentati_b7f8a9de.webp',
    'final-3': '/assets/aistudio/Mockup_showcasing_mobile_applica__2c54f04b_28557558.jpg',
  };

  const media = getProjectMedia('buyzo');
  assert.deepEqual(
    media.map((m) => m.slot),
    Object.keys(expectedAssets)
  );
  for (const item of media) {
    assert.equal(item.customSrc, expectedAssets[item.slot], `buyzo ${item.slot} asset mismatch`);
    assert.notEqual(item.imageFit, 'contain', `buyzo ${item.slot} must render full-bleed cover`);
  }
  assert.notEqual(buyzo.thumbnailImage, getMediaSlot('buyzo', 'hero')?.customSrc);
  assert.equal(getMediaSlot('buyzo', 'hero')?.width, 1600);
  assert.equal(getMediaSlot('buyzo', 'hero')?.height, 900);
  assert.equal(getMediaSlot('buyzo', 'decision-2')?.width, 1600);
  assert.equal(getMediaSlot('buyzo', 'decision-2')?.height, 900);
  assert.equal(getMediaSlot('buyzo', 'decision-3')?.width, 1600);
  assert.equal(getMediaSlot('buyzo', 'decision-3')?.height, 900);
  for (const s of ['final-1', 'final-2', 'final-3'] as const) {
    assert.equal(getMediaSlot('buyzo', s)?.width, 1600);
    assert.equal(getMediaSlot('buyzo', s)?.height, 1200);
  }
});
