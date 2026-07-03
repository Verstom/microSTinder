import { Injectable, NotFoundException, InternalServerErrorException } from '@nestjs/common';
import { CreateMessageDto } from './dto/create-message.dto';

type UpdateMessageDto = Partial<CreateMessageDto>;

@Injectable()
export class MessagesService {
  private readonly baseUrl = process.env.MESSAGES_SERVICE_URL || 'http://localhost:3004';

  async create(dto: CreateMessageDto) {
    const res = await fetch(`${this.baseUrl}/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dto),
    });
    if (!res.ok) {
      throw new InternalServerErrorException('Error al enviar el mensaje');
    }
    return res.json();
  }

  async findAll() {
    const res = await fetch(`${this.baseUrl}/messages`);
    if (!res.ok) {
      throw new InternalServerErrorException('Error al obtener los mensajes');
    }
    return res.json();
  }

  async findOne(id: number) {
    const res = await fetch(`${this.baseUrl}/messages/${id}`);
    if (res.status === 404) {
      throw new NotFoundException('Mensaje no encontrado');
    }
    if (!res.ok) {
      throw new InternalServerErrorException('Error al obtener el mensaje');
    }
    return res.json();
  }

  async findByMatch(matchId: number) {
    const res = await fetch(`${this.baseUrl}/messages/match/${matchId}`);
    if (!res.ok) {
      throw new InternalServerErrorException('Error al obtener los mensajes del match');
    }
    return res.json();
  }

  async findByUser(userId: number) {
    const res = await fetch(`${this.baseUrl}/messages/sender/${userId}`);
    if (!res.ok) {
      throw new InternalServerErrorException('Error al obtener los mensajes del usuario');
    }
    return res.json();
  }

  async update(id: number, dto: UpdateMessageDto) {
    const res = await fetch(`${this.baseUrl}/messages/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dto),
    });
    if (res.status === 404) {
      throw new NotFoundException('Mensaje no encontrado');
    }
    if (!res.ok) {
      throw new InternalServerErrorException('Error al actualizar el mensaje');
    }
    return res.json();
  }

  async remove(id: number) {
    const res = await fetch(`${this.baseUrl}/messages/${id}`, {
      method: 'DELETE',
    });
    if (res.status === 404) {
      throw new NotFoundException('Mensaje no encontrado');
    }
    if (!res.ok) {
      throw new InternalServerErrorException('Error al eliminar el mensaje');
    }
    return res.json();
  }
}