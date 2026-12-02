import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { ProveedorIngredienteService } from '../proveedor-ingrediente/proveedor-ingrediente.service.js';

@Injectable()
export class IngredientesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly proveedorIngredienteService: ProveedorIngredienteService,
  ) {}

  findAll() {
    return this.prisma.ingrediente.findMany({
      orderBy: { id: 'asc' },
    });
  }

  async findOne(id: number) {
    const ingrediente = await this.prisma.ingrediente.findUnique({
      where: { id },
    });

    if (!ingrediente) {
      throw new NotFoundException(`Ingrediente con id ${id} no encontrado`);
    }

    return ingrediente;
  }

  async findOneWithProveedores(id: number) {
    const ingrediente = await this.findOne(id);
    const proveedores =
      await this.proveedorIngredienteService.findProveedoresByIngrediente(id);

    return {
      ...ingrediente,
      proveedores,
    };
  }
}