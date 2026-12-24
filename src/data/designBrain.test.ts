import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DESIGN_BRAIN_TREE,
  designBrainContent,
  formatTreeLine,
} from './designBrain';

test('Design Brain editorial copy matches exact EN wording and includes AR translations', () => {
  assert.equal(designBrainContent.eyebrow.en, 'SYSTEMS & METHODOLOGY');
  assert.equal(designBrainContent.title.en, 'Design Brain');
  assert.equal(designBrainContent.paragraphs.en.length, 2);
  assert.equal(
    designBrainContent.paragraphs.en[0],
    "Great product design isn't guesswork—it is a structured operating system of repeatable rules, scalable tokens, and multi-disciplinary craft."
  );
  assert.equal(
    designBrainContent.paragraphs.en[1],
    'My Design Brain connects core UX governance and bilingual RTL/LTR architecture with hands-on execution across Product UI, Design Systems, Art Direction, and UX Copywriting—allowing teams to move from complex requirements to developer-ready builds without losing clarity.'
  );
  assert.deepEqual(
    designBrainContent.pillars.map((p) => p.en),
    ['Governance & Rules', 'Bilingual Design Systems', 'AI-Assisted Workflows']
  );

  // Verify Arabic strings are populated
  assert.ok(designBrainContent.eyebrow.ar.length > 0);
  assert.ok(designBrainContent.title.ar.length > 0);
  assert.equal(designBrainContent.paragraphs.ar.length, 2);
  assert.ok(designBrainContent.pillars.every((p) => p.ar.length > 0));
});

test('Design Brain directory tree renders exact structure and primary/secondary hierarchy', () => {
  assert.deepEqual(DESIGN_BRAIN_TREE.map(formatTreeLine), [
    'design-brain/',
    '├── rules',
    '└── skills/',
    '    ├── product-ui',
    '    ├── design-systems',
    '    ├── rtl-ltr-architecture',
    '    ├── art-direction',
    '    ├── ux-copywriting',
    '    └── ai-workflows',
  ]);

  const primarySkills = DESIGN_BRAIN_TREE.filter(
    (entry) => entry.kind === 'skill' && entry.isPrimary
  ).map((entry) => entry.label);
  const secondarySkills = DESIGN_BRAIN_TREE.filter(
    (entry) => entry.kind === 'skill' && !entry.isPrimary
  ).map((entry) => entry.label);

  assert.deepEqual(primarySkills, [
    'product-ui',
    'design-systems',
    'rtl-ltr-architecture',
  ]);
  assert.deepEqual(secondarySkills, [
    'art-direction',
    'ux-copywriting',
    'ai-workflows',
  ]);
});

test('Design Brain interactive tooltips match exact EN copy and provide AR translations', () => {
  assert.equal(designBrainContent.inspectHint.en, 'Hover any node to inspect');
  assert.ok(designBrainContent.inspectHint.ar.length > 0);

  const expectedTooltips: Record<string, string> = {
    rules: 'Accessibility contrast, role-based permissions, and strict RTL/LTR layout parity.',
    'product-ui': 'End-to-end SaaS dashboards, B2B/B2C workflows, and high-density data tables.',
    'design-systems': 'Semantic color tokens, modular typography scales, and reusable Figma component libraries.',
    'rtl-ltr-architecture': 'Native Arabic & English bidirectional mirroring designed from the wireframe stage.',
    'art-direction': 'Cohesive visual hierarchy, editorial framing, and domain-tailored product atmospheres.',
    'ux-copywriting': 'Clear microcopy, empty states, error recovery, and structured B2B onboarding flows.',
    'ai-workflows': 'AI-assisted prototyping, rapid user-flow validation, and developer handoff automation.',
  };

  const tooltipNodes = DESIGN_BRAIN_TREE.filter((entry) => entry.tooltip);
  assert.equal(tooltipNodes.length, 7);

  for (const node of tooltipNodes) {
    assert.equal(node.tooltip?.en, expectedTooltips[node.id]);
    assert.ok(node.tooltip && node.tooltip.ar.length > 0);
  }
});
