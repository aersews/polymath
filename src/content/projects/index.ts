import type { CaseStudy } from '../types';
import { drishtiMitra } from './drishtiMitra';
import { seebetter } from './seebetter';
import { crackDetection } from './crackDetection';
import { langwizz } from './langwizz';
import { startupJunction } from './startupJunction';

/**
 * Ordered for Selected Work on the homepage:
 * Startup Junction first, followed by Drishti Mitra, SeeBetter, Crack Detection, Langwizz.
 */
export const CASE_STUDIES: readonly CaseStudy[] = [
  startupJunction,
  drishtiMitra,
  seebetter,
  crackDetection,
  langwizz,
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((study) => study.slug === slug);
}
