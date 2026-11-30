import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { ClientesService } from '../clientes/clientes.service.js';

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

    return this.prisma.pedido.create({
      data: {
        clienteId: data.clienteId,
        empleadoId: data.empleadoId,
        estado: data.estado ?? 'PENDIENTE',
        total: data.total ?? 0,
      },
      include: {
        cliente: true,
        empleado: true,
        detalles: true,
      },
    });
  }

  async findAll() {
    return this.prisma.pedido.findMany({
      include: {
        cliente: true,
        empleado: true,
        detalles: true,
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
        detalles: true,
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
        detalles: true,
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