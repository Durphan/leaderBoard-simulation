import { HttpStatus } from '@nestjs/common';

export class ServiceUnavailableException extends Error {
  message: string;
  code: number;
  constructor(message: string) {
    super(message);
    this.code = HttpStatus.SERVICE_UNAVAILABLE;
  }
}
