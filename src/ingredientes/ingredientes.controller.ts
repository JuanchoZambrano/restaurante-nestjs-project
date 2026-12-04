import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { IngredientesService } from './ingredientes.service.js';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';

@ApiBearerAuth('bearer')
@ApiTags('Ingredientes')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('GERENTE')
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