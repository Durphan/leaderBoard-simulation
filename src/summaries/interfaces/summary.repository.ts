import { Summary } from '../summary.entity';

export interface ISummaryRepository {
  createSummary(summary: Summary): Promise<Summary>;
}
