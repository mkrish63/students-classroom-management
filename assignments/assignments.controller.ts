import { Controller, Get, Post, Body, Param, Put, Delete, Query } from '@nestjs/common';
import { AssignmentsService } from './assignments.service';

@Controller('assignments')
export class AssignmentsController {
  constructor(private assignmentsService: AssignmentsService) {}

  @Get()
  async findAll(@Query('courseId') courseId: string) { return this.assignmentsService.findAll(courseId); }

  @Post()
  async create(@Body() body: any) { return this.assignmentsService.create(body); }

  @Put(':id')
  async update(@Param('id') id: string, @Body() body: any) { return this.assignmentsService.update(id, body); }

  @Delete(':id')
  async remove(@Param('id') id: string) { return this.assignmentsService.remove(id); }
}
