import { HttpStatus } from '@nestjs/common';

export class NotFoundException extends Error {
  message: string;
  code: number;
  constructor(message: string) {
    super(message);
    this.code = HttpStatus.NOT_FOUND;
  }
}
