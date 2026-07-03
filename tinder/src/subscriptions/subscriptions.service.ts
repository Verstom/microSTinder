import { Injectable, NotFoundException, InternalServerErrorException } from '@nestjs/common';
import { CreateSubscriptionDto } from './dto/create-subscription.dto';
import { UpdateSubscriptionDto } from './dto/update-subscription-plan.dto';

@Injectable()
export class SubscriptionsService {
  private readonly baseUrl = process.env.SUBSCRIPTIONS_SERVICE_URL || 'http://localhost:3005';

  async create(userId: number, dto: CreateSubscriptionDto) {
    const res = await fetch(`${this.baseUrl}/subscriptions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId,
        plan: dto.planName,
      }),
    });
    if (!res.ok) {
      throw new InternalServerErrorException('Error al crear la suscripción');
    }
    return res.json();
  }

  async update(id: number, dto: UpdateSubscriptionDto) {
    const res = await fetch(`${this.baseUrl}/subscriptions/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        plan: dto.planName,
      }),
    });
    if (res.status === 404) {
      throw new NotFoundException('Suscripción no encontrada');
    }
    if (!res.ok) {
      throw new InternalServerErrorException('Error al actualizar la suscripción');
    }
    return res.json();
  }

  async findAll() {
    const res = await fetch(`${this.baseUrl}/subscriptions`);
    if (!res.ok) {
      throw new InternalServerErrorException('Error al obtener las suscripciones');
    }
    return res.json();
  }

  async findOne(id: number) {
    const res = await fetch(`${this.baseUrl}/subscriptions/${id}`);
    if (res.status === 404) {
      throw new NotFoundException('Suscripción no encontrada');
    }
    if (!res.ok) {
      throw new InternalServerErrorException('Error al obtener la suscripción');
    }
    return res.json();
  }

  async remove(id: number) {
    const res = await fetch(`${this.baseUrl}/subscriptions/${id}`, {
      method: 'DELETE',
    });
    if (res.status === 404) {
      throw new NotFoundException('Suscripción no encontrada');
    }
    if (!res.ok) {
      throw new InternalServerErrorException('Error al eliminar la suscripción');
    }
    return res.json();
  }

  async getPlans() {
    const res = await fetch(`${this.baseUrl}/subscriptions/plans`);
    if (!res.ok) {
      throw new InternalServerErrorException('Error al obtener los planes');
    }
    return res.json();
  }
}