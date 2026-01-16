import { HttpStatus } from '@nestjs/common';

export class DatabaseException extends Error {
  message: string;
  code: number;
  constructor(message: string) {
    super(message);
    this.code = HttpStatus.INTERNAL_SERVER_ERROR;
  }
}
