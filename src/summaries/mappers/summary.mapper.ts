import { Lead } from 'src/leads/lead.entity';
import { Summary } from '../summary.entity';

export class SummaryMapper {
  static toSummaryEntity(
    summaryText: string,
    nextAction: string,
    leadId: number,
  ): Summary {
    const summary = new Summary();
    summary.content = summaryText;
    summary.nextAction = nextAction;
    summary.lead = { id: leadId } as Lead;

    return summary;
  }
}
