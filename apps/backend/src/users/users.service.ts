import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import type {
  CreateUserDto,
  ResetPasswordDto,
  UpdateUserDto,
  User,
} from '@personal-portfolio/shared';
import { Role } from '@personal-portfolio/shared';
import { Role as PrismaRole, type User as PrismaUser } from '@prisma/client';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  private mapRole(role: PrismaRole): Role {
    return role === PrismaRole.ADMIN ? Role.Admin : Role.User;
  }

  private toSharedUser(user: PrismaUser): User {
    return {
      ...user,
      role: this.mapRole(user.role),
    };
  }

  async create(createUserDto: CreateUserDto): Promise<User> {
    const user = await this.prisma.user.create({
      data: createUserDto,
    });
    return this.toSharedUser(user);
  }

  async findById(id: number): Promise<User | null> {
    const user = await this.prisma.user.findUnique({
      where: { id },
    });
    return user ? this.toSharedUser(user) : null;
  }

  async findByEmail(email: string): Promise<User | null> {
    const user = await this.prisma.user.findUnique({
      where: { email },
    });
    return user ? this.toSharedUser(user) : null;
  }

  async update(id: number, updateUserDto: UpdateUserDto): Promise<User> {
    const user = await this.prisma.user.update({
      where: { id },
      data: updateUserDto,
    });
    return this.toSharedUser(user);
  }

  async remove(id: number): Promise<User> {
    const user = await this.prisma.user.delete({
      where: { id },
    });
    return this.toSharedUser(user);
  }

  async resetPassword(resetPasswordDto: ResetPasswordDto): Promise<User> {
    const user = await this.prisma.user.update({
      where: { email: resetPasswordDto.email },
      data: { password: resetPasswordDto.newPassword },
    });
    return this.toSharedUser(user);
  }

  async getUserRoles(_userId: number): Promise<Role[]> {
    const user = await this.prisma.user.findUnique({
      where: { id: _userId },
      select: { role: true },
    });
    if (!user) {
      return [];
    }
    return [this.mapRole(user.role)];
  }
}
