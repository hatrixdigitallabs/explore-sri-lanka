import type { CategoryId } from './types';

export interface CategoryMeta {
  id: CategoryId;
  color: string; // marker / chip colour
  icon: string; // emoji keeps Phase 1 dependency-free
}

export const CATEGORIES: CategoryMeta[] = [
  { id: 'beach', color: '#1f8fb0', icon: '🏖️' },
  { id: 'heritage', color: '#b5622d', icon: '🏛️' },
  { id: 'hills', color: '#3b8b4a', icon: '⛰️' },
  { id: 'wildlife', color: '#8a6d1f', icon: '🐘' },
  { id: 'nature', color: '#2f7d6b', icon: '🌿' },
  { id: 'city', color: '#6a4c93', icon: '🏙️' },
];

export const categoryById = (id: CategoryId): CategoryMeta =>
  CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[0];
