import { LeadResponseDto } from './leadResponse.dto';
import { ApiProperty } from '@nestjs/swagger';

export class LeadPaginatedResponseDto {
  @ApiProperty({
    description: 'Total number of leads',
    example: 100,
    type: Number,
  })
  total: number;

  @ApiProperty({
    description: 'Current page number',
    example: 1,
    type: Number,
  })
  page: number;

  @ApiProperty({
    description: 'Number of items per page',
    example: 10,
    type: Number,
  })
  limit: number;

  @ApiProperty({
    description: 'Indicates if there is a previous page',
    example: false,
    type: Boolean,
  })
  hasPrevious: boolean;

  @ApiProperty({
    description: 'Indicates if there is a next page',
    example: true,
    type: Boolean,
  })
  hasNext: boolean;

  @ApiProperty({
    description: 'Array of lead data',
    type: [LeadResponseDto],
  })
  data: LeadResponseDto[];

  constructor(
    total: number,
    page: number,
    limit: number,
    data: LeadResponseDto[],
  ) {
    this.total = total;
    this.page = page;
    this.limit = limit;
    this.data = data;
    this.hasPrevious = page > 1;
    this.hasNext = page * limit < total;
  }
}
