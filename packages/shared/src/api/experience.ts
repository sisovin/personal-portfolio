import type { ExperienceCreate, ExperienceUpdate } from '../types/experience';

export type CreateExperienceDto = ExperienceCreate;
export type UpdateExperienceDto = Omit<ExperienceUpdate, 'id'>;
