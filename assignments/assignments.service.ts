import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AssignmentsService {
  constructor(private prisma: PrismaService) {}

  async findAll(courseId: string) {
    return this.prisma.assignment.findMany({ where: { courseId }, orderBy: { dueDate: 'asc' } });
  }

  async create(data: any) {
    if (data.dueDate) data.dueDate = new Date(data.dueDate);
    return this.prisma.assignment.create({ data });
  }

  async update(id: string, data: any) {
    if (data.dueDate) data.dueDate = new Date(data.dueDate);
    return this.prisma.assignment.update({ where: { id }, data });
  }

  async remove(id: string) {
    return this.prisma.assignment.delete({ where: { id } });
  }
}
