import { Injectable, NotFoundException } from '@nestjs/common';
import { UserDto } from './user.dto';

type User = UserDto & { id: number };

@Injectable()
export class UsersService {
  private readonly users = new Map<number, User>();
  private nextId = 1;

  findAll() {
    return Array.from(this.users.values());
  }

  findOne(id: number) {
    const user = this.users.get(id);
    if (!user) throw new NotFoundException(`User ${id} not found`);
    return user;
  }

  create(data: UserDto) {
    return this.save(this.nextId++, data);
  }

  replace(id: number, data: UserDto) {
    this.findOne(id);
    return this.save(id, data);
  }

  remove(id: number) {
    this.findOne(id);
    this.users.delete(id);
  }

  private save(id: number, data: UserDto) {
    const user = { id, name: data.name.trim(), email: data.email };
    this.users.set(id, user);
    return user;
  }
}
