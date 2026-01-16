import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { LeadModule } from 'src/leads/lead.module';
import { CronService } from './cron.service';

@Module({
  imports: [HttpModule, LeadModule],
  providers: [CronService],
  exports: [],
})
export class CronModule {}
