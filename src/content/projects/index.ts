import type { CaseStudy } from '../types';
import { drishtiMitra } from './drishtiMitra';
import { seebetter } from './seebetter';
import { crackDetection } from './crackDetection';
import { langwizz } from './langwizz';
import { startupJunction } from './startupJunction';

/**
 * Ordered exactly for Selected Work on the homepage:
 * Drishti Mitra, SeeBetter, Crack Detection, Langwizz, Startup Junction.
 */
export const CASE_STUDIES: readonly CaseStudy[] = [
  drishtiMitra,
  seebetter,
  crackDetection,
  langwizz,
  startupJunction,
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((study) => study.slug === slug);
}
