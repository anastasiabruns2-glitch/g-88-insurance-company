import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class UsersRepository {
  constructor(
    @InjectRepository(User)
    private readonly repository: Repository<User>
  ) {}

    private readonly repository: Repository<User>,
  ) {}

  //Methode, die User in die DB sichert:
  async save(user: User): Promise<User> {
    return this.repository.save(user);
  }

  //alle aktive User rausziehen:
  async findAllActive(): Promise<User[]> {
    return this.repository.findBy({ active: true });
  }

  //einen User finden
  async findById(id: number): Promise<User | null> {
    return this.repository.findOneBy({ id });
  }

  //löschen bei id
  async deleteById(id: number): Promise<void> {
    await this.repository.delete(id);
  }
}
