import { LeadRequestDto } from '../dto/request/leadRequest.dto';
import { LeadPaginatedResponseDto } from '../dto/response/leadPaginatedResponse.dto';
import { LeadResponseDto } from '../dto/response/leadResponse.dto';
import { Lead } from '../lead.entity';

export class leadMapper {
  static toLeadResponseDto(lead: Lead): LeadResponseDto {
    return new LeadResponseDto(lead);
  }

  static toLeadPaginatedResponseDto(
    total: number,
    page: number,
    limit: number,
    leads: Lead[],
  ): LeadPaginatedResponseDto {
    const leadResponseDtos = leads.map((lead) => this.toLeadResponseDto(lead));
    return new LeadPaginatedResponseDto(total, page, limit, leadResponseDtos);
  }

  static toLeadEntity(leadDto: LeadRequestDto): Lead {
    const lead = new Lead();
    lead.email = leadDto.email;
    lead.firstName = leadDto.firstName;
    lead.lastName = leadDto.lastName;
    lead.phone = leadDto.phone;
    lead.isManual = leadDto.isManual;
    lead.age = leadDto.age || null;
    return lead;
  }
}
