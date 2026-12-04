import { Body, Controller, Get, Param, Post, Put, Patch, UseGuards} from '@nestjs/common';
import { EmpleadosService } from './empleados.service.js';
import { CreateEmpleadoDto } from './dto/create.empleado.dto.js';
import { UpdateEmpleadoDto } from './dto/update.empleado.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js'
import { RolesGuard } from '../auth/guards/roles.guard.js'
import { Roles } from '../auth/decorators/roles.decorator.js'
import { ApiBearerAuth, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { ApiTags } from '@nestjs/swagger';

@ApiBearerAuth('bearer')
@ApiTags('Empleados')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('GERENTE')
@Controller('empleados')
export class EmpleadosController {
  constructor(private readonly empleadosService: EmpleadosService) {}

  @ApiOperation({ summary: 'Obtener todos los empleados' })
  @ApiResponse({ status: 200, description: 'Empleados obtenidos correctamente.'})
  @ApiResponse({ status: 401, description: 'Unauthorized. Invalid or missing token.'})
  @ApiResponse({ status: 403, description: 'Forbidden. You do not have permission to access this resource.'})
  @Get()
  findAll() {
    return this.empleadosService.findAll();
  }

  @ApiOperation({ summary: 'Obtener empleados inactivos' })
  @ApiResponse({ status: 200, description: 'Empleados inactivos obtenidos correctamente.'})
  @ApiResponse({ status: 401, description: 'Unauthorized. Invalid or missing token.'})
  @ApiResponse({ status: 403, description: 'Forbidden. You do not have permission to access this resource.'})
  @ApiResponse({ status: 404, description: 'No inactive employees found.'})
  @Get('inactives')
  getInactive() {
    return this.empleadosService.getInactives();
  }

  @ApiOperation({ summary: 'Obtener un empleado por ID' })
  @ApiResponse({ status: 200, description: 'Empleado obtenido correctamente.'})
  @ApiResponse({ status: 401, description: 'Unauthorized. Invalid or missing token.'})
  @ApiResponse({ status: 403, description: 'Forbidden. You do not have permission to access this resource.'})
  @ApiResponse({ status: 404, description: 'Empleado not found.'})
  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.empleadosService.findOne(id);
  }

  @ApiOperation({ summary: 'Crear un nuevo empleado' })
  @ApiResponse({ status: 201, description: 'Empleado creado correctamente.'})
  @ApiResponse({ status: 400, description: 'Bad Request. Invalid input data.'})
  @ApiResponse({ status: 401, description: 'Unauthorized. Invalid or missing token.'})
  @ApiResponse({ status: 403, description: 'Forbidden. You do not have permission to access this resource.'})
  @ApiResponse({ status: 404, description: 'Empleado not found.'})
  @Post()
  create(@Body() dto: CreateEmpleadoDto) {
    return this.empleadosService.create(dto);
  }

  @ApiOperation({ summary: 'Actualizar un empleado existente' })
  @ApiResponse({ status: 200, description: 'Empleado actualizado correctamente.'})
  @ApiResponse({ status: 400, description: 'Bad Request. Invalid input data.'})
  @ApiResponse({ status: 401, description: 'Unauthorized. Invalid or missing token.'})
  @ApiResponse({ status: 403, description: 'Forbidden. You do not have permission to access this resource.'})
  @Put(':id')
  update(@Param('id') id: number, @Body() dto: UpdateEmpleadoDto) {
    return this.empleadosService.update(id, dto);
  }

  @ApiOperation({ summary: 'Establecer un empleado como inactivo' })
  @ApiResponse({ status: 200, description: 'Empleado establecido como inactivo correctamente.'})
  @ApiResponse({ status: 401, description: 'Unauthorized. Invalid or missing token.'})
  @ApiResponse({ status: 403, description: 'Forbidden. You do not have permission to access this resource.'})
  @ApiResponse({ status: 404, description: 'Empleado not found.'})
  @Patch(':id')
  setinactive(@Param('id') id: number) {
    return this.empleadosService.setInactive(id);
  }
}
