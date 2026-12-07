export interface Skill {
  id: number;
  name: string;
  level: number;
  category: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface SkillCreate {
  name: string;
  level: number;
  category: string;
}

export interface SkillUpdate {
  id: number;
  name?: string;
  level?: number;
  category?: string;
}
