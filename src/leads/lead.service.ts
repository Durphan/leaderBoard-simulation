import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { ILeadService } from './interfaces/lead.service.interface';
import { LeadRequestDto } from './dto/request/leadRequest.dto';
import { LeadPaginatedResponseDto } from './dto/response/leadPaginatedResponse.dto';
import { LeadResponseDto } from './dto/response/leadResponse.dto';
import { LeadRepository } from './lead.repository';
import { leadMapper } from './mappers/leadMapper';
import { SummaryResponseDto } from 'src/summaries/dto/response/summaryResponseDto';
import { SummaryService } from 'src/summaries/summary.service';
@Injectable()
export class LeadService implements ILeadService {
  constructor(
    @Inject(LeadRepository) private readonly _repository: LeadRepository,
    @Inject(SummaryService) private readonly _summaryService: SummaryService,
  ) {}

  async getLeads(
    limit: number,
    page: number,
  ): Promise<LeadPaginatedResponseDto> {
    const result = await this._repository.getLeads(limit, page);
    return leadMapper.toLeadPaginatedResponseDto(
      result.total,
      page,
      limit,
      result.leads,
    );
  }

  async getLead(id: number): Promise<LeadResponseDto> {
    const lead = await this._repository.getLead(id);
    if (!lead) {
      throw new NotFoundException(`Lead with ID ${id} not found`);
    }
    return leadMapper.toLeadResponseDto(lead);
  }

  async createLead(leadDto: LeadRequestDto): Promise<LeadResponseDto> {
    leadDto.isManual = true;
    const createdLead = await this._repository.createLead(
      leadMapper.toLeadEntity(leadDto),
    );
    return leadMapper.toLeadResponseDto(createdLead);
  }

  async createSummary(id: number): Promise<SummaryResponseDto> {
    return this._summaryService.createSummary(await this.getLead(id));
  }

  async addExportedLead(lead: LeadRequestDto): Promise<LeadResponseDto> {
    lead.isManual = false;
    const createdLead = await this._repository.createLead(
      leadMapper.toLeadEntity(lead),
    );
    return leadMapper.toLeadResponseDto(createdLead);
  }
}
