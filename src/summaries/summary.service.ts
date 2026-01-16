import {
  Inject,
  Injectable,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ISummaryService } from './interfaces/summary.service.interface';
import { LeadResponseDto } from 'src/leads/dto/response/leadResponse.dto';
import { SummaryResponseDto } from './dto/response/summaryResponseDto';
import { ConfigService } from '@nestjs/config';
import { GoogleGenAI } from '@google/genai';
import { SummaryMapper } from './mappers/summary.mapper';
import { SummaryRepository } from './summary.repository';

@Injectable()
export class SummaryService implements ISummaryService {
  private genAi: GoogleGenAI;
  constructor(
    private readonly configService: ConfigService,
    @Inject(SummaryRepository)
    private readonly _summaryRepository: SummaryRepository,
  ) {
    const apiKey = this.configService.getOrThrow<string>('GEMINI_API_KEY');
    this.genAi = new GoogleGenAI({
      apiKey: apiKey,
    });
  }

  async createSummary(lead: LeadResponseDto): Promise<SummaryResponseDto> {
    const prompt = `You are an AI assistant for a financial services company specializing in retirement planning. Provide a concise summary for the following lead information and suggest an appropriate action based on their age, considering their potential interest in retirement products:\n
    Name: ${lead.firstName} ${lead.lastName}\n
    Email: ${lead.email}\n
    Phone: ${lead.phone}\n
    Age: ${lead.age || 'Not specified'}\n
    **Summary**: [Provide a brief summary of the lead's profile here]\n
    **Action**: [Suggest an action based on the lead's age and profile]\n`;

    const response = await this.genAi.models.generateContent({
      model: 'gemini-flash-latest',
      contents: [
        {
          text: prompt,
        },
      ],
      config: {
        candidateCount: 1,
      },
    });
    if (!response.text) {
      throw new ServiceUnavailableException('Failed to generate summary');
    }

    const text = response.text;
    console.log('Generated Summary Response:', text);
    const summaryMatch = text.match(/\*\*Summary\*\*:\s*(.+?)(?:\n|$)/i);
    const actionMatch = text.match(/\*\*Action\*\*:\s*(.+?)(?:\n|$)/i);

    const summary = summaryMatch
      ? summaryMatch[1].trim()
      : text.split('\n')[0]?.trim() || 'No summary available.';
    const nextAction = actionMatch
      ? actionMatch[1].trim()
      : 'No specific action suggested.';

    await this._summaryRepository.createSummary(
      SummaryMapper.toSummaryEntity(summary, nextAction, lead.id),
    );

    return new SummaryResponseDto(summary, nextAction);
  }
}
