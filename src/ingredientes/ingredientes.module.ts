import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module.js';
import { ProveedorIngredienteModule } from '../proveedor-ingrediente/proveedor-ingrediente.module.js';
import { IngredientesController } from './ingredientes.controller.js';
import { IngredientesService } from './ingredientes.service.js';

@Module({
  imports: [PrismaModule, ProveedorIngredienteModule],
  controllers: [IngredientesController],
  providers: [IngredientesService],
  exports: [IngredientesService],
})
export class IngredientesModule {}