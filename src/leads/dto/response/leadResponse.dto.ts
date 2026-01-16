import { Lead } from '../../lead.entity';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class LeadResponseDto {
  @ApiProperty({
    description: 'The unique identifier of the lead',
    example: 1,
    type: Number,
  })
  id: number;

  @ApiProperty({
    description: 'The first name of the lead',
    example: 'John',
    type: String,
  })
  firstName: string;

  @ApiProperty({
    description: 'The last name of the lead',
    example: 'Doe',
    type: String,
  })
  lastName: string;

  @ApiProperty({
    description: 'The email address of the lead',
    example: 'john.doe@example.com',
    type: String,
  })
  email: string;

  @ApiProperty({
    description: 'The phone number of the lead',
    example: '+1234567890',
    type: String,
  })
  phone: string;

  @ApiProperty({
    description: 'Indicates if the lead was created manually',
    example: true,
    type: Boolean,
  })
  isManual: boolean;

  @ApiPropertyOptional({
    description: 'The age of the lead',
    example: 30,
    type: Number,
  })
  age: number | null;

  constructor(lead: Lead) {
    this.id = lead.id;
    this.firstName = lead.firstName;
    this.lastName = lead.lastName;
    this.email = lead.email;
    this.phone = lead.phone;
    this.isManual = lead.isManual;
    this.age = lead.age;
  }
}
