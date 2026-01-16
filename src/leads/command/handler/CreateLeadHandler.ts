import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { CreateLeadCommand } from '../CreateLeadCommand';
import { LeadService } from '../../lead.service';

@CommandHandler(CreateLeadCommand)
export class CreateLeadHandler implements ICommandHandler<CreateLeadCommand> {
  constructor(private readonly leadService: LeadService) {}

  async execute(command: CreateLeadCommand) {
    const { leadRequestDto } = command;
    return await this.leadService.createLead(leadRequestDto);
  }
}
