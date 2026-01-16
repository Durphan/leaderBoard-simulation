import { HttpService } from '@nestjs/axios';
import { Inject, Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { LeadService } from 'src/leads/lead.service';
import { RandomUserResponse, User } from './type/UserType';
import { LeadRequestDto } from 'src/leads/dto/request/leadRequest.dto';

@Injectable()
export class CronService {
  constructor(
    @Inject(LeadService) private readonly _leadService: LeadService,
    @Inject(HttpService) private readonly httpService: HttpService,
  ) {}
  @Cron(CronExpression.EVERY_MINUTE)
  importLeads() {
    const apiUrl = 'https://randomuser.me/api/?results=10';
    this.httpService.get<RandomUserResponse>(apiUrl).subscribe({
      next: (response) => {
        const results = response.data.results;
        const promises = results.map(async (user: User) => {
          const leadDto = new LeadRequestDto();
          leadDto.firstName = user.name.first;
          leadDto.lastName = user.name.last;
          leadDto.email = user.email;
          leadDto.phone = user.phone;
          leadDto.age = user.dob.age;
          return this._leadService.addExportedLead(leadDto);
        });
        Promise.all(promises).catch((error) => {
          console.error('Error importing leads:', error);
        });
      },
      error: (error) => {
        console.error('HTTP error fetching users:', error);
      },
    });
  }
}
