import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { ClientesService } from '../clientes/clientes.service.js';

export interface DetallePedidoInput {
  platoId: number;
  cantidad: number;
  precioUnitario?: number | string;
}

@Injectable()
export class PedidosService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly clientesService: ClientesService,
  ) {}

  async create(data: {
    clienteId: number;
    empleadoId: number;
    estado?: string;
    total?: number | string;
    detalles?: DetallePedidoInput[];
  }) {
    const cliente = await this.prisma.cliente.findUnique({
      where: { id: data.clienteId },
    });
    if (!cliente) {
      throw new NotFoundException(`Cliente con id ${data.clienteId} no encontrado`);
    }

    const empleado = await this.prisma.empleado.findUnique({
      where: { id: data.empleadoId },
    });
    if (!empleado) {
      throw new NotFoundException(`Empleado con id ${data.empleadoId} no encontrado`);
    }

    let detallesCreate:
      | Array<{ platoId: number; cantidad: number; precioUnitario: number }>
      | undefined;
    let totalCalculado = data.total !== undefined ? Number(data.total) : 0;

    if (data.detalles && data.detalles.length > 0) {
      detallesCreate = [];
      let suma = 0;

      for (const item of data.detalles) {
        const plato = await this.prisma.plato.findUnique({
          where: { id: item.platoId },
        });
        if (!plato) {
          throw new NotFoundException(`Plato con id ${item.platoId} no encontrado`);
        }

        const precioUnit =
          item.precioUnitario !== undefined
            ? Number(item.precioUnitario)
            : Number(plato.precio ?? 0);

        suma += precioUnit * item.cantidad;

        detallesCreate.push({
          platoId: item.platoId,
          cantidad: item.cantidad,
          precioUnitario: precioUnit,
        });
      }

      if (data.total === undefined) {
        totalCalculado = suma;
      }
    }

    return this.prisma.pedido.create({
      data: {
        clienteId: data.clienteId,
        empleadoId: data.empleadoId,
        estado: data.estado ?? 'PENDIENTE',
        total: totalCalculado,
        ...(detallesCreate ? { detalles: { create: detallesCreate } } : {}),
      },
      include: {
        cliente: true,
        empleado: true,
        detalles: {
          include: {
            plato: true,
          },
        },
      },
    });
  }

  async findAll() {
    return this.prisma.pedido.findMany({
      include: {
        cliente: true,
        empleado: true,
        detalles: {
          include: {
            plato: true,
          },
        },
      },
      orderBy: { id: 'desc' },
    });
  }

  async findOne(id: number) {
    const pedido = await this.prisma.pedido.findUnique({
      where: { id },
      include: {
        cliente: true,
        empleado: true,
        detalles: {
          include: {
            plato: true,
          },
        },
      },
    });

    if (!pedido) {
      throw new NotFoundException(`Pedido con id ${id} no encontrado`);
    }

    return pedido;
  }

  async update(
    id: number,
    data: {
      estado?: string;
      total?: number | string;
    },
  ) {
    await this.findOne(id);

    return this.prisma.pedido.update({
      where: { id },
      data,
      include: {
        cliente: true,
        empleado: true,
        detalles: {
          include: {
            plato: true,
          },
        },
      },
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.pedido.delete({
      where: { id },
    });
  }
}