import { Injectable } from '@nestjs/common';
import { UsersRepository } from './users.repository';
import { User } from './user.entity';
import { Role } from './enums/role.enum';

@Injectable()
export class UsersService {
  constructor(private readonly repository: UsersRepository) {}

  //Methoden vom Service:
  // Sichern der User: Logik
  // Situation 2: Admin sichert den User selbst
  // Business-Logik 1: Kunde bekommt automatisch die Role: Customer
  // Business-Logik 2: Kunde soll automatisch active sein
  async create(user: User): Promise<User> {
    user.role = Role.CUSTOMER;
    user.active = true;
    return this.repository.save(user);
  }

  //alle aktiven Users finden
  async getAllActiveUsers(): Promise<User[]> {
    return this.repository.findAllActive();
  }

  async getActiveUserById(id: number): Promise<User> {
    const user: User | null = await this.repository.findById(id);

    // Situ1 User nicht gefunden
    // Situ2 User da, aber nicht active
    // Situ3 User da und active
    if (!user || !user.active) {
      throw Error();
    }

    return user;
  }

  //Änderung bei Usern machen
  async update(id: number, user: User): Promise<void> {
    const foundUser: User | null = await this.repository.findById(id);

    if (foundUser) {
      foundUser.name = user.name;
      await this.repository.save(foundUser);
    }
  }

  // Soft-delete: Role active auf false ändern, dadurch wird er nicht mehr beachtet
  async deleteById(id: number): Promise<void> {
    const user: User = await this.getActiveUserById(id);
    user.active = false;
    await this.repository.save(user);
  }

  //Wiederherstellung: von nicht active auf active setzen:
  async restoreById(id: number): Promise<void> {
    const foundUser: User | null = await this.repository.findById(id);

    if (foundUser && !foundUser.active) {
      foundUser.active = true;
      await this.repository.save(foundUser);
    }
  }

  // Role setzen:
  async setRole(id: number, role: Role): Promise<void> {
    const user: User = await this.getActiveUserById(id);
    user.role = role;
    await  this.repository.save(user);
  }
}
