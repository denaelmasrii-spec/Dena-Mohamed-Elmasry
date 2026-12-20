import test from 'node:test';
import assert from 'node:assert/strict';
import { getCoverFraming } from './coverFraming';

test('3KEYS and Buyzo use object-contain, px-2 breathing room, and exact matched backdrops', () => {
  const threeKeys = getCoverFraming('3keys');
  assert.equal(threeKeys.fitClass, 'object-contain object-center');
  assert.equal(threeKeys.paddingClass, 'px-2');
  assert.equal(threeKeys.backdropClass, 'bg-[#111010]');
  assert.equal(threeKeys.isWideContain, true);

  const buyzo = getCoverFraming('buyzo');
  assert.equal(buyzo.fitClass, 'object-contain object-center');
  assert.equal(buyzo.paddingClass, 'px-2');
  assert.equal(buyzo.backdropClass, 'bg-[#161547]');
  assert.equal(buyzo.isWideContain, true);
});

test('other five wide 16:9 covers use object-contain with matched backdrops and no extra px-2 padding', () => {
  const expected: Record<string, string> = {
    wessam: 'bg-[#11162B]',
    'skills-bank': 'bg-[#EFF3FC]',
    glimsy: 'bg-gradient-to-r from-[#5E1FD0] to-[#D93AB5]',
    peip: 'bg-[#E3EFF5]',
    'mixed-miles': 'bg-[#F3EDF7]',
  };

  for (const [slug, backdrop] of Object.entries(expected)) {
    const config = getCoverFraming(slug);
    assert.equal(config.fitClass, 'object-contain object-center', slug);
    assert.equal(config.paddingClass, '', slug);
    assert.equal(config.backdropClass, backdrop, slug);
    assert.equal(config.isWideContain, true, slug);
  }
});

test('standard 3:2 and 4:3 covers stay on edge-to-edge object-cover with no extra horizontal padding', () => {
  const standardSlugs = [
    'mini-market',
    'vocacy',
    'qa3aa',
    'petarea',
    'intelligencia',
    'jeddahderm',
    'logistics',
    'smart-shopping',
    'banque-misr',
  ];

  for (const slug of standardSlugs) {
    const config = getCoverFraming(slug);
    assert.equal(config.fitClass, 'object-cover object-center', slug);
    assert.equal(config.paddingClass, '', slug);
    assert.equal(config.backdropClass, null, slug);
    assert.equal(config.isWideContain, false, slug);
  }
});
