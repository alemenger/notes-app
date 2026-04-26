import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { NotesService } from './notes.service';

@Controller('notes')
export class NotesController {
  constructor(private readonly notesService: NotesService) {}

  @Post()
  create(@Body() body: { title: string; content: string }) {
    return this.notesService.create(body);
  }

  @Get()
  findAll(@Query('archived') archived?: string) {
    const archivedFilter =
      archived === undefined ? undefined : archived === 'true';

    return this.notesService.findAll(archivedFilter);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() body: { title?: string; content?: string; archived?: boolean },
  ) {
    return this.notesService.update(Number(id), body);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.notesService.remove(Number(id));
  }
}