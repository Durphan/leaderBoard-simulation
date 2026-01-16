import { ApiProperty } from '@nestjs/swagger';

export class SummaryResponseDto {
  @ApiProperty({
    description: 'The summary text',
    example: 'This is a summary of the leads.',
    type: String,
  })
  summary: string;

  @ApiProperty({
    description: 'The next recommended action',
    example: 'Contact the leads via email.',
    type: String,
  })
  nextAction: string;

  constructor(summary: string, nextAction: string) {
    this.summary = summary;
    this.nextAction = nextAction;
  }
}
