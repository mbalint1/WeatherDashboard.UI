export type CropCategory =
  | 'indoor-start'
  | 'direct-sow'
  | 'perennial'
  | 'fruit-tree'
  | 'expansion'
  | 'project';

export interface CropTimeline {
  indoorStartDate?: string;   // ISO date
  transplantDate?: string;    // ISO date
  directSowStart?: string;    // ISO date
  directSowEnd?: string;      // ISO date
  harvestStart?: string;      // ISO date
  harvestEnd?: string;        // ISO date
}

export interface Crop {
  id: string;
  name: string;
  varieties?: string[];
  category: CropCategory;
  timeline: CropTimeline;
  lightHours?: number;
  notes?: string[];
}

export interface ActionItem {
  cropId: string;
  cropName: string;
  type: 'start' | 'transplant' | 'sow' | 'plant' | 'task';
  label: string;
  date: Date;
  daysAway: number;
}
