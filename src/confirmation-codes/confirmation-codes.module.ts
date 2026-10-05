import { Module } from '@nestjs/common';
import { ConfirmationCodesRepository } from './confirmation-codes.repository';
import { ConfirmationCodesService } from './confirmation-codes.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfirmationCode } from './confirmation-code.entity';

@Module({
  providers: [ConfirmationCodesRepository, ConfirmationCodesService],
  imports: [TypeOrmModule.forFeature([ConfirmationCode])],
  exports: [ConfirmationCodesService],
})
export class ConfirmationCodesModule {}
