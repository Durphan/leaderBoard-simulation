import { QueryHandler, IQueryHandler } from '@nestjs/cqrs';
import { GetLeadByIdQuery } from '../GetLeadByIdQuery';
import { LeadService } from '../../lead.service';

@QueryHandler(GetLeadByIdQuery)
export class GetLeadByIdHandler implements IQueryHandler<GetLeadByIdQuery> {
  constructor(private readonly leadService: LeadService) {}

  async execute(query: GetLeadByIdQuery) {
    const { id } = query;
    return await this.leadService.getLead(id);
  }
}
