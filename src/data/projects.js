import { CASE_STUDIES } from '../config/siteConfig';

export const projects = CASE_STUDIES.map((study) => ({
  ...study,
  description: study.solution,
}));
