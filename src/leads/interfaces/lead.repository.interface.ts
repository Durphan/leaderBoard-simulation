import { Lead } from '../lead.entity';

export interface ILeadRepository {
  getLeads(
    limit: number,
    page: number,
  ): Promise<{ total: number; leads: Lead[] }>;
  getLead(id: number): Promise<Lead | null>;
  createLead(lead: Lead): Promise<Lead>;
}
