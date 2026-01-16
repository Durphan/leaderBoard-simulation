import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CqrsModule } from '@nestjs/cqrs';
import { Lead } from './lead.entity';
import { CacheModule } from '@nestjs/cache-manager';
import { LeadService } from './lead.service';
import { LeadRepository } from './lead.repository';
import { CreateLeadHandler } from './command/handler/CreateLeadHandler';
import { GetLeadsHandler } from './queries/handlers/GetLeadsHandler';
import { GetLeadByIdHandler } from './queries/handlers/GetLeadByIdHandler';
import { SummaryModule } from '../summaries/summary.module';
import { LeadController } from './lead.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([Lead]),
    CacheModule.register(),
    CqrsModule,
    SummaryModule,
  ],
  providers: [
    LeadService,
    {
      provide: LeadRepository,
      useClass: LeadRepository,
    },
    CreateLeadHandler,
    GetLeadsHandler,
    GetLeadByIdHandler,
  ],
  controllers: [LeadController],
  exports: [LeadService],
})
export class LeadModule {}
