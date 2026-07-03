import { Injectable, NotFoundException, InternalServerErrorException } from '@nestjs/common';
import { CreateInteractionDto } from './dto/create-interaction.dto';

@Injectable()
export class InteractionsService {
  private readonly baseUrl = process.env.INTERACTIONS_SERVICE_URL || 'http://localhost:3002';

  async findAll() {
    const res = await fetch(`${this.baseUrl}/interactions`);
    if (!res.ok) {
      throw new InternalServerErrorException('Error al obtener interacciones');
    }
    return res.json();
  }

  async findByUser(userId: number) {
    const res = await fetch(`${this.baseUrl}/interactions/sent/${userId}`);
    if (!res.ok) {
      throw new InternalServerErrorException('Error al obtener interacciones enviadas');
    }
    return res.json();
  }

  async findReceivedByUser(userId: number) {
    const res = await fetch(`${this.baseUrl}/interactions/received/${userId}`);
    if (!res.ok) {
      throw new InternalServerErrorException('Error al obtener interacciones recibidas');
    }
    return res.json();
  }

  async create(dto: CreateInteractionDto) {
    const res = await fetch(`${this.baseUrl}/interactions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dto),
    });
    if (!res.ok) {
      throw new InternalServerErrorException('Error al crear interacción');
    }
    return res.json();
  }

  async remove(id: number) {
    const res = await fetch(`${this.baseUrl}/interactions/${id}`, {
      method: 'DELETE',
    });
    if (res.status === 404) {
      throw new NotFoundException('Interacción no encontrada');
    }
    if (!res.ok) {
      throw new InternalServerErrorException('Error al eliminar interacción');
    }
    return res.json();
  }
}