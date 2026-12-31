import { describe, expect, it } from 'vitest';
import { DESTINATIONS, cameraPosition, getDestination, graphicsDpr } from '../deep/catalog';
import { COLLECTIONS, DESTINATION_META, matchDestinations } from '../deep/expansionCatalog';

describe('Deep Space destination catalogue', () => {
  it('has unique ids and a collection for every destination', () => {
    expect(new Set(DESTINATIONS.map(item => item.id)).size).toBe(DESTINATIONS.length);
    for (const item of DESTINATIONS) {
      expect(COLLECTIONS).toContain(DESTINATION_META[item.id].collection);
      expect(getDestination(item.id)).toBe(item);
    }
  });

  it('search matches every word, case-insensitively', () => {
    const hits = matchDestinations(DESTINATIONS, 'BLACK hole', 'All');
    expect(hits.map(item => item.id)).toContain('black-hole');
    expect(matchDestinations(DESTINATIONS, 'black zzz-no-match', 'All')).toEqual([]);
    expect(matchDestinations(DESTINATIONS, '   ', 'All')).toHaveLength(DESTINATIONS.length);
  });

  it('collection filter only returns that collection', () => {
    for (const collection of COLLECTIONS) {
      const hits = matchDestinations(DESTINATIONS, '', collection);
      expect(hits.length).toBeGreaterThan(0);
      for (const item of hits) {
        expect(DESTINATION_META[item.id].collection).toBe(collection);
      }
    }
  });
});

describe('Deep Space camera and graphics budgets', () => {
  it('keeps every preset on its declared distance, portrait scaled by 1.4', () => {
    for (const item of DESTINATIONS) {
      for (const preset of ['home', 'above', 'edge'] as const) {
        const [x, y, z] = cameraPosition(item.id, preset);
        expect(x).toBe(0);
        const [, py, pz] = cameraPosition(item.id, preset, true);
        expect(Math.hypot(py, pz)).toBeCloseTo(Math.hypot(y, z) * 1.4, 8);
      }
    }
  });

  it('above preset looks down more steeply than edge-on', () => {
    const [, aboveY] = cameraPosition('andromeda', 'above');
    const [, edgeY] = cameraPosition('andromeda', 'edge');
    expect(aboveY).toBeGreaterThan(edgeY);
  });

  it('caps DPR by quality, destination class and pixel budget', () => {
    // Small viewport: the quality cap binds, not the pixel budget.
    expect(graphicsDpr('milky-way', 'low', 800, 600, 3)).toBe(1);
    expect(graphicsDpr('milky-way', 'high', 800, 600, 3)).toBe(1.5);
    // Volume destinations get a stricter cap than ordinary scenes.
    expect(graphicsDpr('orion-nebula', 'high', 640, 480, 3)).toBe(1.25);
    // Huge viewport: the pixel budget binds below the quality cap.
    expect(graphicsDpr('milky-way', 'high', 7680, 4320, 2)).toBeLessThan(0.5);
    // Never below the floor, even for a tiny reported device DPR.
    expect(graphicsDpr('milky-way', 'auto', 800, 600, 0)).toBe(0.1);
  });
});
