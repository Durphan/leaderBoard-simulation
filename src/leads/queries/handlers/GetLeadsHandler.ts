import { QueryHandler, IQueryHandler } from '@nestjs/cqrs';
import { GetLeadsQuery } from '../GetLeadsQuery';
import { LeadService } from '../../lead.service';

@QueryHandler(GetLeadsQuery)
export class GetLeadsHandler implements IQueryHandler<GetLeadsQuery> {
  constructor(private readonly leadService: LeadService) {}

  async execute(query: GetLeadsQuery) {
    const { page } = query;
    return await this.leadService.getLeads(10, page);
  }
}
