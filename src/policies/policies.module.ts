import { Module } from '@nestjs/common';
import { PoliciesController } from './policies.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Policy } from './policy.entity';
import { PoliciesService } from './policies.service';
import { CarsModule } from '../cars/cars.module';
import { PoliciesRepository } from './policies.repository';


@Module({
  controllers: [PoliciesController],
  imports: [TypeOrmModule.forFeature([Policy]), CarsModule],
  providers: [PoliciesService, PoliciesRepository],
})
export class PoliciesModule {}
