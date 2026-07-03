import { Injectable, NotFoundException, InternalServerErrorException } from '@nestjs/common';

@Injectable()
export class MatchesService {
  private readonly baseUrl = process.env.MATCHES_SERVICE_URL || 'http://localhost:3003';

  async findAll() {
    const res = await fetch(`${this.baseUrl}/matches`);
    if (!res.ok) {
      throw new InternalServerErrorException('Error al obtener matches');
    }
    return res.json();
  }

  async findOne(id: number) {
    const res = await fetch(`${this.baseUrl}/matches/${id}`);
    if (res.status === 404) {
      throw new NotFoundException('Match no encontrado');
    }
    if (!res.ok) {
      throw new InternalServerErrorException('Error al obtener el match');
    }
    return res.json();
  }

  async create(user1Id: number, user2Id: number) {
    const res = await fetch(`${this.baseUrl}/matches`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ user1Id, user2Id }),
    });
    if (!res.ok) {
      throw new InternalServerErrorException('Error al crear el match');
    }
    return res.json();
  }

  async findByUser(userId: number) {
    const res = await fetch(`${this.baseUrl}/matches/user/${userId}`);
    if (!res.ok) {
      throw new InternalServerErrorException('Error al obtener matches del usuario');
    }
    return res.json();
  }

  async remove(id: number) {
    const res = await fetch(`${this.baseUrl}/matches/${id}`, {
      method: 'DELETE',
    });
    if (res.status === 404) {
      throw new NotFoundException('Match no encontrado');
    }
    if (!res.ok) {
      throw new InternalServerErrorException('Error al eliminar el match');
    }
    return res.json();
  }
}