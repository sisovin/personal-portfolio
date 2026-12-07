import type { SkillCreate, SkillUpdate } from '../types/skill';

export type CreateSkillDto = SkillCreate;
export type UpdateSkillDto = Omit<SkillUpdate, 'id'>;
