import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateExperienceDto } from './dto/create-experience.dto';
import { UpdateExperienceDto } from './dto/update-experience.dto';

@Injectable()
export class ExperiencesService {
  constructor(private readonly prisma: PrismaService) {}

  create(createExperienceDto: CreateExperienceDto) {
    return this.prisma.experience.create({
      data: {
        ...createExperienceDto,
        startDate: new Date(createExperienceDto.startDate),
        endDate: createExperienceDto.endDate ? new Date(createExperienceDto.endDate) : null,
      },
    });
  }

  findAll() {
    return this.prisma.experience.findMany({
      orderBy: [{ startDate: 'desc' }, { company: 'asc' }],
    });
  }

  findOne(id: number) {
    return this.prisma.experience.findUnique({
      where: { id },
    });
  }

  update(id: number, updateExperienceDto: UpdateExperienceDto) {
    return this.prisma.experience.update({
      where: { id },
      data: {
        ...updateExperienceDto,
        ...(updateExperienceDto.startDate ? { startDate: new Date(updateExperienceDto.startDate) } : {}),
        ...(Object.prototype.hasOwnProperty.call(updateExperienceDto, 'endDate')
          ? {
              endDate: updateExperienceDto.endDate ? new Date(updateExperienceDto.endDate) : null,
            }
          : {}),
      },
    });
  }

  remove(id: number) {
    return this.prisma.experience.delete({
      where: { id },
    });
  }
}
