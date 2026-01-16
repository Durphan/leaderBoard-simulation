import { SummaryResponseDto } from 'src/summaries/dto/response/summaryResponseDto';
import { LeadRequestDto } from '../dto/request/leadRequest.dto';
import { LeadPaginatedResponseDto } from '../dto/response/leadPaginatedResponse.dto';
import { LeadResponseDto } from '../dto/response/leadResponse.dto';

export interface ILeadService {
  getLeads(limit: number, page: number): Promise<LeadPaginatedResponseDto>;
  getLead(id: number): Promise<LeadResponseDto>;
  createLead(lead: LeadRequestDto): Promise<LeadResponseDto>;
  addExportedLead(lead: LeadRequestDto): Promise<LeadResponseDto>;
  createSummary(id: number): Promise<SummaryResponseDto>;
}
