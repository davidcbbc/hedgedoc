/*
 * SPDX-FileCopyrightText: 2025 The HedgeDoc developers (see AUTHORS file)
 *
 * SPDX-License-Identifier: AGPL-3.0-only
 */
import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

import { SessionGuard } from '../../../auth/session.guard';
import { NoteMetadataDto } from '../../../dtos/note-metadata.dto';
import { NoteService } from '../../../notes/note.service';
import { OpenApi } from '../../utils/decorators/openapi.decorator';

@UseGuards(SessionGuard)
@OpenApi(401)
@ApiTags('notes')
@Controller('public-notes')
export class PublicNotesController {
  constructor(private noteService: NoteService) {}

  @Get()
  @OpenApi(200)
  async getPublicNotes(): Promise<NoteMetadataDto[]> {
    return await this.noteService.getPublicNoteMetadata();
  }
}
