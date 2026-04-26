import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class NotesService {
  constructor(private prisma: PrismaService) {}

  create(data: { title: string; content: string }) {
    return this.prisma.note.create({
      data,
    });
  }

  findAll(archived?: boolean) {
    return this.prisma.note.findMany({
      where: archived === undefined ? {} : { archived },
      orderBy: { createdAt: 'desc' },
    });
  }

  async update(
    id: number,
    data: { title?: string; content?: string; archived?: boolean },
  ) {
    await this.findOne(id);

    return this.prisma.note.update({
      where: { id },
      data,
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.note.delete({
      where: { id },
    });
  }

  async findOne(id: number) {
    const note = await this.prisma.note.findUnique({
      where: { id },
    });

    if (!note) {
      throw new NotFoundException('Note not found');
    }

    return note;
  }
}