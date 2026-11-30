import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { PlatosService } from '../platos/platos.service.js';

@Injectable()
export class DetallePedidosService {
  constructor(
  private readonly prisma: PrismaService,
  private readonly platosService: PlatosService,
) {}

  findAll() {
    return this.prisma.detallePedido.findMany();
  }

  findOne(id: number) {
    return this.prisma.detallePedido.findUnique({
      where: { id },
    });
  }

  async create(data: any) {
  const plato =
    await this.platosService.findOne(
      data.platoId,
    );

  if (!plato) {
    throw new NotFoundException(
      'El plato no existe',
    );
  }

  return this.prisma.detallePedido.create({
    data,
  });
}

  update(id: number, data: any) {
    return this.prisma.detallePedido.update({
      where: { id },
      data,
    });
  }

  remove(id: number) {
    return this.prisma.detallePedido.delete({
      where: { id },
    });
  }
}