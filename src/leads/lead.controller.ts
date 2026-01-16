import {
  Body,
  Controller,
  Get,
  Post,
  Param,
  Query,
  UseInterceptors,
} from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
  ApiBody,
} from '@nestjs/swagger';
import { GetLeadsQuery } from './queries/GetLeadsQuery';
import { GetLeadByIdQuery } from './queries/GetLeadByIdQuery';
import { LeadRequestDto } from './dto/request/leadRequest.dto';
import { LeadResponseDto } from './dto/response/leadResponse.dto';
import { LeadPaginatedResponseDto } from './dto/response/leadPaginatedResponse.dto';
import { CreateLeadCommand } from './command/CreateLeadCommand';
import { CacheInterceptor } from '@nestjs/cache-manager';
import { SummaryResponseDto } from 'src/summaries/dto/response/summaryResponseDto';
import { SummaryService } from '../summaries/summary.service';

@ApiTags('Leads')
@UseInterceptors(CacheInterceptor)
@Controller('leads')
export class LeadController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
    private readonly _summaryService: SummaryService,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Get paginated list of leads' })
  @ApiQuery({
    name: 'page',
    required: false,
    type: Number,
    description: 'Page number',
  })
  @ApiResponse({
    status: 200,
    description: 'List of leads',
    type: LeadPaginatedResponseDto,
  })
  async getLeads(@Query('page') page: number = 1) {
    return await this.queryBus.execute(new GetLeadsQuery(page));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a lead by ID' })
  @ApiParam({ name: 'id', type: Number, description: 'Lead ID' })
  @ApiResponse({
    status: 200,
    description: 'Lead details',
    type: LeadResponseDto,
  })
  async getLead(@Param('id') id: number) {
    return await this.queryBus.execute(new GetLeadByIdQuery(id));
  }

  @Post()
  @ApiOperation({ summary: 'Create a new lead' })
  @ApiResponse({
    status: 201,
    description: 'Lead created',
    type: LeadResponseDto,
  })
  @ApiBody({
    type: LeadRequestDto,
    description: 'Lead creation payload',
  })
  async createLead(@Body() requestDto: LeadRequestDto) {
    return await this.commandBus.execute(new CreateLeadCommand(requestDto));
  }
  @Post(':id/summary')
  @ApiOperation({ summary: 'Create a summary for a lead' })
  @ApiParam({ name: 'id', type: Number, description: 'Lead ID' })
  @ApiResponse({
    status: 201,
    description: 'Summary created',
    type: SummaryResponseDto,
  })
  async createSummary(id: number): Promise<SummaryResponseDto> {
    return this._summaryService.createSummary(await this.getLead(id));
  }
}
