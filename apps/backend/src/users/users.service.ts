import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import type {
  CreateUserDto,
  ResetPasswordDto,
  UpdateUserDto,
  User,
} from '@personal-portfolio/shared';
import { Role } from '@personal-portfolio/shared';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createUserDto: CreateUserDto): Promise<User> {
    return this.prisma.user.create({
      data: createUserDto,
    });
  }

  async findById(id: number): Promise<User | null> {
    return this.prisma.user.findUnique({
      where: { id },
    });
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.prisma.user.findUnique({
      where: { email },
    });
  }

  async update(id: number, updateUserDto: UpdateUserDto): Promise<User> {
    return this.prisma.user.update({
      where: { id },
      data: updateUserDto,
    });
  }

  async remove(id: number): Promise<User> {
    return this.prisma.user.delete({
      where: { id },
    });
  }

  async resetPassword(resetPasswordDto: ResetPasswordDto): Promise<User> {
    return this.prisma.user.update({
      where: { email: resetPasswordDto.email },
      data: { password: resetPasswordDto.newPassword },
    });
  }

  async getUserRoles(_userId: number): Promise<Role[]> {
    return [Role.User];
  }
}
