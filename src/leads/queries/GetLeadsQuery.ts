import { Query } from '@nestjs/cqrs';
import { LeadPaginatedResponseDto } from '../dto/response/leadPaginatedResponse.dto';

export class GetLeadsQuery extends Query<LeadPaginatedResponseDto> {
  constructor(public readonly page: number) {
    super();
  }
}
