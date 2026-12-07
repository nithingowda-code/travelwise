import { describe, expect, it } from 'vitest';
import { ALL_INDIA_REGIONS } from '../data/indiaRegions';
import { YATRA_DESTINATIONS } from '../data/yatraDestinations';
import { TripWizardPreferences } from '../types/yatra';
import { findMatchingRegions, getDestinationsForStates, resolveCityCoordinates } from './destinationResolver';
import { generateYatraItinerary } from './itineraryEngine';

function createBasePrefs(overrides: Partial<TripWizardPreferences> = {}): TripWizardPreferences {
  return {
    startCity: 'Bengaluru',
    destinationStateIds: ['goa'],
    startDate: '2026-11-20',
    daysCount: 5,
    group: {
      adults: 2,
      children: 0,
      seniors: 0,
      mobilityNeeds: false,
    },
    totalBudgetINR: 45000,
    budgetStyle: 'mid-range',
    transportMode: 'own_car',
    interests: ['beaches', 'heritage', 'nature'],
    crowdPreference: 'avoid_crowds',
    famousRatio: 60,
    mustVisitText: '',
    avoidPlacesText: '',
    foodPreference: 'all',
    healthIssuesText: '',
    comfortRemote: 'moderate',
    ...overrides,
  };
}

describe('Destination resolution & itinerary engine', () => {
  it('generates a 5-day Goa itinerary strictly containing Goa destinations (never Hampi)', () => {
    const plan = generateYatraItinerary(
      createBasePrefs({ destinationStateIds: ['goa'], daysCount: 5 })
    );

    expect(plan.totalDays).toBe(5);
    expect(plan.days).toHaveLength(5);
    expect(plan.title).toContain('Goa');
    expect(plan.title).not.toContain('Karnataka');

    plan.days.forEach((day) => {
      expect(day.stateName).toBe('Goa');
      day.slots.forEach((slot) => {
        expect(slot.destination.stateId).toBe('goa');
        expect(slot.destination.name.toLowerCase()).not.toContain('hampi');
      });
    });
  });

  it('generates state-accurate itineraries for all 36 Indian States and UTs', () => {
    ALL_INDIA_REGIONS.forEach((region) => {
      const plan = generateYatraItinerary(
        createBasePrefs({
          destinationStateIds: [region.id],
          daysCount: 5,
        })
      );

      expect(plan.days).toHaveLength(5);
      plan.days.forEach((day) => {
        expect(day.stateName).toBe(region.name);
        day.slots.forEach((slot) => {
          expect(slot.destination.stateId).toBe(region.id);
        });
      });
    });
  });

  it('matches typos and city aliases such as "gioa" or "jaipur" or "manali"', () => {
    const gioaMatch = findMatchingRegions('gioa');
    expect(gioaMatch.regions[0]?.id).toBe('goa');

    const jaipurMatch = findMatchingRegions('jaipur');
    expect(jaipurMatch.regions[0]?.id).toBe('rajasthan');

    const manaliMatch = findMatchingRegions('manali');
    expect(manaliMatch.regions[0]?.id).toBe('himachal-pradesh');
  });

  it('prioritizes mustVisitText and excludes avoidPlacesText', () => {
    const plan = generateYatraItinerary(
      createBasePrefs({
        destinationStateIds: ['goa'],
        daysCount: 4,
        mustVisitText: 'Anjuna Sunset Market',
        avoidPlacesText: 'Baga',
      })
    );

    const allNames = plan.days.flatMap((d) =>
      d.slots.map((s) => s.destination.name.toLowerCase())
    );
    expect(allNames.some((n) => n.includes('anjuna sunset market'))).toBe(true);
    expect(allNames.some((n) => n.includes('baga'))).toBe(false);
  });

  it('resolves city origin coordinates cleanly', () => {
    const mumbai = resolveCityCoordinates('Mumbai', [0, 0]);
    expect(mumbai[0]).toBeCloseTo(19.076, 2);
    expect(mumbai[1]).toBeCloseTo(72.8777, 2);
  });

  it('uses unique, non-repeating landmark images across all 36 states, 26 curated spots, and per-state destinations', () => {
    const regionImages = ALL_INDIA_REGIONS.map((r) => r.image);
    expect(new Set(regionImages).size).toBe(ALL_INDIA_REGIONS.length);

    const curatedImages = YATRA_DESTINATIONS.map((d) => d.image);
    expect(new Set(curatedImages).size).toBe(YATRA_DESTINATIONS.length);

    ALL_INDIA_REGIONS.forEach((region) => {
      const stateDests = getDestinationsForStates([region.id]);
      const stateImgSet = new Set(stateDests.map((d) => d.image));
      expect(stateImgSet.size).toBe(stateDests.length);
    });
  });
});
