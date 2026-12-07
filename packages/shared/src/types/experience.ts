export interface Experience {
  id: number;
  company: string;
  role: string;
  description: string;
  startDate: Date;
  endDate: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface ExperienceCreate {
  company: string;
  role: string;
  description: string;
  startDate: string;
  endDate?: string;
}

export interface ExperienceUpdate {
  id: number;
  company?: string;
  role?: string;
  description?: string;
  startDate?: string;
  endDate?: string | null;
}
