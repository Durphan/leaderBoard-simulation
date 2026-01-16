import { InjectRepository } from '@nestjs/typeorm';
import { ISummaryRepository } from './interfaces/summary.repository';
import { Summary } from './summary.entity';
import { Repository } from 'typeorm';

export class SummaryRepository implements ISummaryRepository {
  constructor(
    @InjectRepository(Summary)
    private readonly summaryRepository: Repository<Summary>,
  ) {}

  createSummary(summary: Summary): Promise<Summary> {
    return this.summaryRepository.save(summary);
  }
}
