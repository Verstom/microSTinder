import { Injectable, NotFoundException, InternalServerErrorException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';

type UpdateUserDto = Partial<CreateUserDto>;

@Injectable()
export class UsersService {
  private readonly baseUrl = process.env.USERS_SERVICE_URL || 'http://localhost:3001';

  async create(dto: CreateUserDto) {
    const res = await fetch(`${this.baseUrl}/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dto),
    });
    if (!res.ok) {
      throw new InternalServerErrorException('Error al crear usuario en microservicio');
    }
    return res.json();
  }

  async findAll() {
    const res = await fetch(`${this.baseUrl}/users`);
    if (!res.ok) {
      throw new InternalServerErrorException('Error al obtener usuarios en microservicio');
    }
    return res.json();
  }

  async findOne(id: number) {
    const res = await fetch(`${this.baseUrl}/users/${id}`);
    if (res.status === 404) {
      throw new NotFoundException('Usuario no encontrado');
    }
    if (!res.ok) {
      throw new InternalServerErrorException('Error al obtener usuario en microservicio');
    }
    return res.json();
  }

  async update(id: number, dto: UpdateUserDto) {
    const res = await fetch(`${this.baseUrl}/users/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dto),
    });
    if (res.status === 404) {
      throw new NotFoundException('Usuario no encontrado');
    }
    if (!res.ok) {
      throw new InternalServerErrorException('Error al actualizar usuario en microservicio');
    }
    return res.json();
  }

  async remove(id: number) {
    const res = await fetch(`${this.baseUrl}/users/${id}`, {
      method: 'DELETE',
    });
    if (res.status === 404) {
      throw new NotFoundException('Usuario no encontrado');
    }
    if (!res.ok) {
      throw new InternalServerErrorException('Error al eliminar usuario en microservicio');
    }
    return res.json();
  }
}