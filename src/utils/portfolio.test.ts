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
  HERO_GRID_CELL_PX,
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

test('portfolio contains exactly 15 projects and 3 exact featured projects', () => {
  assert.equal(portfolioData.projects.length, 15);
  const featured = getFeaturedProjects();
  assert.deepEqual(
    featured.map((p) => p.slug),
    ['3keys', 'wessam', 'mini-market']
  );
});

test('filterProjects accurately filters by each category and getFilterCounts matches', () => {
  const all = filterProjects(portfolioData.projects, 'all');
  assert.equal(all.length, 15);

  const platforms = filterProjects(portfolioData.projects, 'platforms');
  assert.ok(platforms.every((p) => p.category.includes('platforms')));
  assert.equal(platforms.length, 7);

  const mobile = filterProjects(portfolioData.projects, 'mobile');
  assert.ok(mobile.every((p) => p.category.includes('mobile')));
  assert.equal(mobile.length, 7);

  const websites = filterProjects(portfolioData.projects, 'websites');
  assert.ok(websites.every((p) => p.category.includes('websites')));
  assert.equal(websites.length, 6);

  const research = filterProjects(portfolioData.projects, 'research');
  assert.deepEqual(
    research.map((p) => p.slug),
    ['smart-shopping', 'banque-misr']
  );

  assert.deepEqual(getFilterCounts(), {
    all: 15,
    platforms: 7,
    mobile: 7,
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

test('getNextProject wraps cleanly around the 15-project list', () => {
  const last = portfolioData.projects[portfolioData.projects.length - 1];
  const next = getNextProject(last.slug);
  assert.equal(next.slug, '3keys');
  assert.equal(getProjectBySlug('3keys')?.title, '3KEYS');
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

test('mediaManifest covers all 15 projects with valid paths, dimensions, and bilingual metadata', () => {
  assert.equal(Object.keys(mediaManifest).length, 15);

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
  assert.equal(HERO_GRID_CELL_PX, 20);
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

test('3keys through vocacy, intelligencia, and banque-misr define custom coverImage while remaining projects preserve wireframes', () => {
  const withCover = portfolioData.projects.filter((project) => Boolean(project.coverImage));
  assert.deepEqual(
    withCover.map((project) => project.slug),
    ['3keys', 'wessam', 'mini-market', 'glimsy', 'qa3aa', 'peip', 'mixed-miles', 'skills-bank', 'vocacy', 'intelligencia', 'banque-misr']
  );

  const threeKeys = getProjectBySlug('3keys');
  assert.equal(threeKeys?.coverImage, '/assets/aistudio/Brand_Identity_f9375508.png');
  assert.ok((threeKeys?.coverAlt?.en.trim().length ?? 0) > 0);
  assert.ok((threeKeys?.coverAlt?.ar.trim().length ?? 0) > 0);

  const wessam = getProjectBySlug('wessam');
  assert.equal(wessam?.coverImage, '/assets/aistudio/Wessam_Portfolio_Cover_bb27eac2.png');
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
  assert.equal(peip?.coverImage, '/assets/aistudio/Wessam_Portfolio_Cover__2__f0ce6671.png');
  assert.equal(peip?.coverBorder, 'light');
  assert.ok((peip?.coverAlt?.en.trim().length ?? 0) > 0);
  assert.ok((peip?.coverAlt?.ar.trim().length ?? 0) > 0);

  const mixedMiles = getProjectBySlug('mixed-miles');
  assert.equal(mixedMiles?.coverImage, '/assets/aistudio/Wessam_Portfolio_Cover__3__f26a5561.png');
  assert.equal(mixedMiles?.coverBorder, 'light');
  assert.ok((mixedMiles?.coverAlt?.en.trim().length ?? 0) > 0);
  assert.ok((mixedMiles?.coverAlt?.ar.trim().length ?? 0) > 0);

  const skillsBank = getProjectBySlug('skills-bank');
  assert.equal(skillsBank?.coverImage, '/assets/aistudio/cover__5__7a39f204.png');
  assert.equal(skillsBank?.coverBorder, 'light');
  assert.ok((skillsBank?.coverAlt?.en.trim().length ?? 0) > 0);
  assert.ok((skillsBank?.coverAlt?.ar.trim().length ?? 0) > 0);

  const vocacy = getProjectBySlug('vocacy');
  assert.equal(vocacy?.coverImage, '/assets/aistudio/Vocacy-Website_Homepage_0aac5831.jpg');
  assert.equal(vocacy?.coverBorder, 'light');
  assert.ok((vocacy?.coverAlt?.en.trim().length ?? 0) > 0);
  assert.ok((vocacy?.coverAlt?.ar.trim().length ?? 0) > 0);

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
  assert.equal(getMediaSlot('intelligencia', 'hero')?.src, '/projects/intelligencia/hero.webp');
  assert.equal(getMediaSlot('banque-misr', 'hero')?.src, '/projects/banque-misr/hero.webp');
  assert.equal(getProjectBySlug('smart-shopping')?.coverImage, undefined);
  assert.equal(getProjectBySlug('logistics')?.coverImage, undefined);
  assert.equal(getProjectBySlug('petarea')?.coverImage, undefined);
  assert.equal(getProjectBySlug('jeddahderm')?.coverImage, undefined);
});
