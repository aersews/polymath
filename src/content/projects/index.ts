import type { CaseStudy } from '../types';
import { drishtiMitra } from './drishtiMitra';
import { seebetter } from './seebetter';
import { langwizz } from './langwizz';
import { startupJunction } from './startupJunction';
import { crackDetection } from './crackDetection';

export const CASE_STUDIES: readonly CaseStudy[] = [
  drishtiMitra,
  seebetter,
  langwizz,
  startupJunction,
  crackDetection,
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((study) => study.slug === slug);
}
