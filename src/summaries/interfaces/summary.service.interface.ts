import { LeadResponseDto } from 'src/leads/dto/response/leadResponse.dto';
import { SummaryResponseDto } from '../dto/response/summaryResponseDto';

export interface ISummaryService {
  createSummary(lead: LeadResponseDto): Promise<SummaryResponseDto>;
}
