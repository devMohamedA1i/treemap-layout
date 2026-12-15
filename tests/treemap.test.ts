import { describe, expect, it } from 'vitest';
import { squarify } from '../src/treemap';

describe('squarified treemap', () => {
  it('tiles the full area proportionally', () => {
    const rects = squarify([
      { name: 'a', value: 50 },
      { name: 'b', value: 25 },
      { name: 'c', value: 25 },
    ], 100, 100);
    const total = rects.reduce((sum, r) => sum + r.width * r.height, 0);
    expect(total).toBeCloseTo(10000, 0);
    const a = rects.find((r) => r.name === 'a')!;
    expect(a.width * a.height).toBeCloseTo(5000, -1);
  });

  it('keeps rects inside bounds and handles padding', () => {
    const rects = squarify([
      { name: 'x', value: 10 },
      { name: 'y', value: 1 },
      { name: 'z', value: 0 },
    ], 200, 80, 2);
    for (const r of rects) {
      expect(r.x).toBeGreaterThanOrEqual(0);
      expect(r.x + r.width).toBeLessThanOrEqual(200);
      expect(r.y + r.height).toBeLessThanOrEqual(80);
    }
    expect(rects.find((r) => r.name === 'z')!.width).toBe(0);
  });
});
