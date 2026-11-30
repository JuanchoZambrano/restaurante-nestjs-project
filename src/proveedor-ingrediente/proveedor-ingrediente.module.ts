import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module.js';
import { ProveedorIngredienteController } from './proveedor-ingrediente.controller.js';
import { ProveedorIngredienteService } from './proveedor-ingrediente.service.js';

@Module({
  imports: [PrismaModule],
  controllers: [ProveedorIngredienteController],
  providers: [ProveedorIngredienteService],
  exports: [ProveedorIngredienteService],
})
export class ProveedorIngredienteModule {}