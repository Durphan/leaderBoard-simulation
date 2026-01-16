import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Summary } from './summary.entity';
import { SummaryService } from './summary.service';
import { HttpModule } from '@nestjs/axios';
import { ConfigModule } from '@nestjs/config';
import { SummaryRepository } from './summary.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([Summary]),
    HttpModule,
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
  ],
  providers: [
    SummaryService,
    {
      provide: SummaryRepository,
      useClass: SummaryRepository,
    },
  ],
  exports: [SummaryService],
})
export class SummaryModule {}
