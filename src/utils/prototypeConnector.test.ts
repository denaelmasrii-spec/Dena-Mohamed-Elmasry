import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildOrthogonalSegment,
  computeConnectorProgress,
  computeStepOutOffset,
} from './prototypeConnector';

test('buildOrthogonalSegment emits strictly straight 90-degree M/L commands with zero curves', () => {
  const rightSeg = buildOrthogonalSegment({
    cardEdgeX: 1136,
    yStart: 250,
    yEnd: 550,
    stepOut: 52,
    side: 'right',
  });

  assert.equal(rightSeg.pathD, 'M 1136 250 L 1188 250 L 1188 550 L 1136 550');
  assert.equal(rightSeg.outerX, 1188);
  assert.equal(rightSeg.totalLength, 404);
  assert.equal(rightSeg.yMid, 400);
  // Ensure zero Bezier/arc commands
  assert.equal(/[CQSTAcqsta]/.test(rightSeg.pathD), false);

  const leftSeg = buildOrthogonalSegment({
    cardEdgeX: 0,
    yStart: 620,
    yEnd: 920,
    stepOut: 44,
    side: 'left',
  });

  assert.equal(leftSeg.pathD, 'M 0 620 L -44 620 L -44 920 L 0 920');
  assert.equal(leftSeg.outerX, -44);
  assert.equal(leftSeg.totalLength, 388);
  assert.equal(leftSeg.yMid, 770);
  assert.equal(/[CQSTAcqsta]/.test(leftSeg.pathD), false);
});

test('computeConnectorProgress clamps cleanly to [0, 1] and interpolates linearly', () => {
  assert.equal(computeConnectorProgress(100, 200, 600), 0);
  assert.equal(computeConnectorProgress(200, 200, 600), 0);
  assert.equal(computeConnectorProgress(400, 200, 600), 0.5);
  assert.equal(computeConnectorProgress(600, 200, 600), 1);
  assert.equal(computeConnectorProgress(800, 200, 600), 1);
});

test('computeStepOutOffset scales gracefully inside open side margins', () => {
  assert.equal(computeStepOutOffset(152), 52);
  assert.equal(computeStepOutOffset(72), 52);
  assert.equal(computeStepOutOffset(56), 40);
  assert.equal(computeStepOutOffset(20), 18);
});
