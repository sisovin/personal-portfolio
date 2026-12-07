import { SetMetadata } from '@nestjs/common';
import type { Role } from '@personal-portfolio/shared';

export const ROLES_KEY = 'roles';
export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles);
