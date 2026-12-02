import {
  Controller,
  Get,
  Param,
  Body,
  Post,
  Put,
  Delete,
} from '@nestjs/common';
import { ClientesService } from './clientes.service.js';
import { CreateClienteDto } from './dto/create.cliente.dto.js';
import { UpdateClienteDto } from './dto/update.cliente.dto.js';
import { UseGuards } from '@nestjs/common'
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js'
import { RolesGuard } from '../auth/guards/roles.guard.js'
import { Roles } from '../auth/decorators/roles.decorator.js'
import { ApiBearerAuth, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { ApiTags } from '@nestjs/swagger';

@ApiBearerAuth('bearer')
@ApiTags('Clientes')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('GERENTE', 'MESERO')
@Controller('clientes')
export class ClientesController {
  constructor(private readonly clientesService: ClientesService) {}

  @ApiOperation({ summary: 'Obtener todos los clientes' })
  @ApiResponse({ status: 200, description: 'Clientes obtenidos correctamente.'})
  @ApiResponse({ status: 401, description: 'Unauthorized. Invalid or missing token.'})
  @ApiResponse({ status: 403, description: 'Forbidden. You do not have permission to access this resource.'})
  @ApiResponse({ status: 404, description: 'No clients found.'})
  @Get()
  findAll() {
    return this.clientesService.findAll();
  }

  @ApiOperation({ summary: 'Obtener un cliente por ID' })
  @ApiResponse({ status: 200, description: 'Cliente obtenido correctamente.'})
  @ApiResponse({ status: 401, description: 'Unauthorized. Invalid or missing token.'})
  @ApiResponse({ status: 403, description: 'Forbidden. You do not have permission to access this resource.'})
  @ApiResponse({ status: 404, description: 'Cliente not found.'})
  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.clientesService.findOne(id);
  }

  @ApiOperation({ summary: 'Crear un nuevo cliente' })
  @ApiResponse({ status: 201, description: 'Cliente creado correctamente.'})
  @ApiResponse({ status: 400, description: 'Bad Request. Invalid input data.'})
  @ApiResponse({ status: 401, description: 'Unauthorized. Invalid or missing token.'})
  @ApiResponse({ status: 403, description: 'Forbidden. You do not have permission to access this resource.'})
  @ApiResponse({ status: 404, description: 'Cliente not found.'})
  @Post()
  create(@Body() dto: CreateClienteDto) {
    return this.clientesService.create(dto);
  }

  @ApiOperation({ summary: 'Actualizar un cliente existente' })
  @ApiResponse({ status: 200, description: 'Cliente actualizado correctamente.'})
  @ApiResponse({ status: 400, description: 'Bad Request. Invalid input data.'})
  @ApiResponse({ status: 401, description: 'Unauthorized. Invalid or missing token.'})
  @ApiResponse({ status: 403, description: 'Forbidden. You do not have permission to access this resource.'})
  @ApiResponse({ status: 404, description: 'Cliente not found.'})
  @Put(':id')
  update(@Param('id') id: number, @Body() dto: UpdateClienteDto) {
    return this.clientesService.update(id, dto);
  }

  @ApiOperation({ summary: 'Eliminar un cliente existente' })
  @ApiResponse({ status: 200, description: 'Cliente eliminado correctamente.'})
  @ApiResponse({ status: 401, description: 'Unauthorized. Invalid or missing token.'})
  @ApiResponse({ status: 403, description: 'Forbidden. You do not have permission to access this resource.'})
  @ApiResponse({ status: 404, description: 'Cliente not found.'})
  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.clientesService.remove(id);
  }
}
