import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { ConfirmationCode } from './confirmation-code.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class ConfirmationCodesRepository {
  constructor(
    @InjectRepository(ConfirmationCode)
    private readonly repository: Repository<ConfirmationCode>
  ) {}

  async save(confirmationCode: ConfirmationCode): Promise<ConfirmationCode> {
    return this.repository.save(confirmationCode);
  }
}
