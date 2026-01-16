import { Query } from '@nestjs/cqrs';
import { LeadResponseDto } from '../dto/response/leadResponse.dto';

export class GetLeadByIdQuery extends Query<LeadResponseDto> {
  constructor(public readonly id: number) {
    super();
  }
}
