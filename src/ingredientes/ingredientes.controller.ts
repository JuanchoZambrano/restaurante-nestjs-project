import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { IngredientesService } from './ingredientes.service.js';

@Controller('ingredientes')
export class IngredientesController {
  constructor(private readonly ingredientesService: IngredientesService) {}

  @Get()
  findAll() {
    return this.ingredientesService.findAll();
  }

  @Get(':id/proveedores')
  findOneWithProveedores(@Param('id', ParseIntPipe) id: number) {
    return this.ingredientesService.findOneWithProveedores(id);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.ingredientesService.findOne(id);
  }
}