import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Lead } from './lead.entity';
import type { ILeadRepository } from './interfaces/lead.repository.interface';

@Injectable()
export class LeadRepository implements ILeadRepository {
  constructor(
    @InjectRepository(Lead)
    private readonly leadRepository: Repository<Lead>,
  ) {}

  async createLead(lead: Lead): Promise<Lead> {
    return await this.leadRepository.save(lead);
  }

  async getLeads(
    limit: number,
    page: number,
  ): Promise<{ total: number; leads: Lead[] }> {
    const offset = (page - 1) * limit;
    const [leads, total] = await this.leadRepository.findAndCount({
      skip: offset,
      take: limit,
    });
    return { total, leads };
  }

  async getLead(id: number): Promise<Lead | null> {
    const lead = await this.leadRepository.findOne({ where: { id } });
    return lead || null;
  }
}
