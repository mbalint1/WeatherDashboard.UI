import type { Crop } from '../types/garden';

// All dates are for the 2026 growing season.
// Future enhancement: replace with GET /api/garden/crops
export const crops: Crop[] = [
  // ── Indoor Starts ─────────────────────────────────────────────────────────
  {
    id: 'onions',
    name: 'Onions',
    varieties: ['Red Tropea', 'Pompeii'],
    category: 'indoor-start',
    timeline: { indoorStartDate: '2026-01-18', transplantDate: '2026-04-19' },
    lightHours: 14,
    notes: ['2–3 seeds per cell, thin to 1', 'Trim tops to 3–4"', 'Bottom water only'],
  },
  {
    id: 'shallots',
    name: 'Shallots',
    varieties: ['Davidor'],
    category: 'indoor-start',
    timeline: { indoorStartDate: '2026-01-18', transplantDate: '2026-04-19' },
    lightHours: 14,
    notes: ['Can keep 2 per cell in large cells', 'Bottom water only'],
  },
  {
    id: 'leeks',
    name: 'Leeks',
    varieties: ['Giant Dawn'],
    category: 'indoor-start',
    timeline: { indoorStartDate: '2026-01-18', transplantDate: '2026-04-19' },
    lightHours: 14,
    notes: ['Thin to 1 per cell', 'Trim tops to 3–4"'],
  },
  {
    id: 'peppers',
    name: 'Peppers',
    category: 'indoor-start',
    timeline: { indoorStartDate: '2026-02-08', transplantDate: '2026-05-25' },
    lightHours: 16,
    notes: ['Long season — needs full 16h light'],
  },
  {
    id: 'tomatoes',
    name: 'Tomatoes',
    varieties: ['San Marzano'],
    category: 'indoor-start',
    timeline: { indoorStartDate: '2026-03-08', transplantDate: '2026-05-25' },
    lightHours: 16,
    notes: ['8–10 weeks indoors', 'Harden off before transplant'],
  },
  {
    id: 'basil',
    name: 'Basil',
    category: 'indoor-start',
    timeline: { indoorStartDate: '2026-03-22', transplantDate: '2026-05-25' },
    lightHours: 14,
    notes: ['Sensitive to cold — wait until after last frost'],
  },
  {
    id: 'cucumbers',
    name: 'Cucumbers',
    category: 'indoor-start',
    timeline: { indoorStartDate: '2026-04-19', transplantDate: '2026-05-25' },
    lightHours: 16,
    notes: ['3–4 weeks max indoors — do not start early'],
  },

  // ── Direct Sow ────────────────────────────────────────────────────────────
  {
    id: 'carrots',
    name: 'Carrots',
    category: 'direct-sow',
    timeline: {
      directSowStart: '2026-04-15',
      directSowEnd: '2026-05-15',
      harvestStart: '2026-07-15',
      harvestEnd: '2026-09-15',
    },
    notes: ['Sandy soil — good drainage helps'],
  },
  {
    id: 'lettuce',
    name: 'Lettuce',
    category: 'direct-sow',
    timeline: {
      directSowStart: '2026-04-15',
      directSowEnd: '2026-05-15',
      harvestStart: '2026-05-20',
      harvestEnd: '2026-07-01',
    },
    notes: ['Succession sow every 2–3 weeks'],
  },
  {
    id: 'onion-sets',
    name: 'Onion Sets',
    varieties: ['Yellow'],
    category: 'direct-sow',
    timeline: {
      directSowStart: '2026-05-01',
      directSowEnd: '2026-05-15',
      harvestStart: '2026-08-01',
      harvestEnd: '2026-09-01',
    },
  },
  {
    id: 'potatoes',
    name: 'Potatoes',
    varieties: ['Kennebec'],
    category: 'direct-sow',
    timeline: {
      directSowStart: '2026-05-01',
      directSowEnd: '2026-05-15',
      harvestStart: '2026-08-15',
      harvestEnd: '2026-09-30',
    },
    notes: ['Good storage variety'],
  },

  // ── Perennials ────────────────────────────────────────────────────────────
  {
    id: 'garlic',
    name: 'Garlic',
    category: 'perennial',
    timeline: { harvestStart: '2026-07-15', harvestEnd: '2026-07-31' },
    notes: ['Planted October 2025', 'Harvest when lower leaves brown'],
  },
  {
    id: 'strawberries',
    name: 'Strawberries',
    varieties: ['June-bearing'],
    category: 'perennial',
    timeline: { harvestStart: '2026-06-10', harvestEnd: '2026-06-30' },
    notes: ['Established beds'],
  },
  {
    id: 'blueberries',
    name: 'Blueberries',
    category: 'perennial',
    timeline: { harvestStart: '2026-07-15', harvestEnd: '2026-08-15' },
    notes: ['Require pH 4.5–5.5', 'Pine mulch to maintain acidity'],
  },
  {
    id: 'herbs',
    name: 'Perennial Herbs',
    varieties: ['Chives', 'Purple Sage', 'Thyme'],
    category: 'perennial',
    timeline: {},
    notes: ['Established — overwinter well in Zone 5b'],
  },

  // ── Fruit Trees ───────────────────────────────────────────────────────────
  {
    id: 'peach',
    name: 'Peach Tree',
    category: 'fruit-tree',
    timeline: { harvestStart: '2026-08-01', harvestEnd: '2026-09-01' },
    notes: ['Established'],
  },
  {
    id: 'apple',
    name: 'Apple Tree',
    category: 'fruit-tree',
    timeline: { directSowStart: '2026-04-01', directSowEnd: '2026-04-30' },
    notes: ['Plant in April', 'Choose disease-resistant variety for Maine'],
  },

  // ── Expansion ─────────────────────────────────────────────────────────────
  {
    id: 'strawberries-new',
    name: 'New Strawberries',
    varieties: ['June-bearing'],
    category: 'expansion',
    timeline: { directSowStart: '2026-04-15', directSowEnd: '2026-05-01' },
    notes: ['First harvest next season', 'Plant in prepared bed'],
  },
  {
    id: 'blueberries-new',
    name: 'New Blueberries',
    category: 'expansion',
    timeline: { directSowStart: '2026-04-15', directSowEnd: '2026-05-15' },
    notes: [
      'Use multiple varieties for cross-pollination',
      'Amend soil to pH 4.5–5.5 before planting',
      'Pine mulch immediately after planting',
    ],
  },

  // ── Projects ──────────────────────────────────────────────────────────────
  {
    id: 'corn',
    name: 'Corn',
    category: 'project',
    timeline: {
      directSowStart: '2026-05-25',
      directSowEnd: '2026-06-05',
      harvestStart: '2026-08-15',
      harvestEnd: '2026-09-15',
    },
    notes: [
      '20×20 ft block in pasture — block plant for pollination, not rows',
      'Tarp area late March – early April (4–6 weeks)',
      'Remove tarp mid–late May, add compost',
      'Direct sow only when soil ≥60°F — do NOT start indoors',
    ],
  },
];

// Separate task list — not crops but time-sensitive garden actions
// Future enhancement: GET /api/garden/tasks
export const tasks = [
  {
    id: 'tick-tubes-spring',
    label: 'Deploy tick tubes — edges, brush lines & structures',
    date: new Date('2026-05-01'),
  },
  {
    id: 'corn-tarp',
    label: 'Tarp corn plot (20×20 ft pasture section)',
    date: new Date('2026-03-28'),
  },
];
