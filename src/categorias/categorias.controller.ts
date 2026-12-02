import { Controller, Get, Param, Post, Body, Put, Delete } from '@nestjs/common';
import { CategoriasService } from './categorias.service.js';
import { CreateCategoriaDto } from './dto/create.categoria.dto.js';
import { UpdateCategoriaDto } from './dto/update.categoria.dto.js';
import { UseGuards } from '@nestjs/common'
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js'
import { RolesGuard } from '../auth/guards/roles.guard.js'
import { Roles } from '../auth/decorators/roles.decorator.js'
import { ApiBearerAuth, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { ApiTags } from '@nestjs/swagger';

@ApiBearerAuth('bearer')
@ApiTags('Categorias')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('GERENTE')
@Controller('categorias')
export class CategoriasController {
  constructor(private readonly categoriasService: CategoriasService) {}

  @ApiOperation({ summary: 'Obtener todas las categorias' })
  @ApiResponse({ status: 200, description: 'Categorias obtenidas correctamente.'})
  @ApiResponse({ status: 401, description: 'Unauthorized. Invalid or missing token.'})
  @ApiResponse({ status: 403, description: 'Forbidden. You do not have permission to access this resource.'})
  @Get()
  findAll() {
    return this.categoriasService.findAll();
  }

  @ApiOperation({ summary: 'Obtener una categoria por ID' })
  @ApiResponse({ status: 200, description: 'Categoria obtenida correctamente.'})
  @ApiResponse({ status: 401, description: 'Unauthorized. Invalid or missing token.'})
  @ApiResponse({ status: 403, description: 'Forbidden. You do not have permission to access this resource.'})
  @ApiResponse({ status: 404, description: 'Categoria not found.'})
  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.categoriasService.findOne(id);
  }

  @ApiOperation({ summary: 'Crear una nueva categoria' })
  @ApiResponse({ status: 201, description: 'Categoria creada correctamente.'})
  @ApiResponse({ status: 400, description: 'Bad Request. Invalid input data.'})
  @ApiResponse({ status: 401, description: 'Unauthorized. Invalid or missing token.'})
  @ApiResponse({ status: 403, description: 'Forbidden. You do not have permission to access this resource.'})
  @Post()
  create(@Body() dto: CreateCategoriaDto) {
    return this.categoriasService.create(dto);
  }

  @ApiOperation({ summary: 'Actualizar una categoria existente' })
  @ApiResponse({ status: 200, description: 'Categoria actualizada correctamente.'})
  @ApiResponse({ status: 400, description: 'Bad Request. Invalid input data.'})
  @ApiResponse({ status: 401, description: 'Unauthorized. Invalid or missing token.'})
  @ApiResponse({ status: 403, description: 'Forbidden. You do not have permission to access this resource.'})
  @ApiResponse({ status: 404, description: 'Categoria not found.'})
  @Put(':id')
  update(@Param('id') id: number, @Body() dto: UpdateCategoriaDto) {
    return this.categoriasService.update(id, dto);
  }

  @ApiOperation({ summary: 'Eliminar una categoria existente' })
  @ApiResponse({ status: 200, description: 'Categoria eliminada correctamente.'})
  @ApiResponse({ status: 401, description: 'Unauthorized. Invalid or missing token.'})
  @ApiResponse({ status: 403, description: 'Forbidden. You do not have permission to access this resource.'})
  @ApiResponse({ status: 404, description: 'Categoria not found.'})
  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.categoriasService.remove(id);
  }
}
