import { Command } from '@nestjs/cqrs';
import { LeadRequestDto } from '../dto/request/leadRequest.dto';
import { LeadResponseDto } from '../dto/response/leadResponse.dto';

export class CreateLeadCommand extends Command<LeadResponseDto> {
  constructor(public readonly leadRequestDto: LeadRequestDto) {
    super();
  }
}
