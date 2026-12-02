import { PartialType } from '@nestjs/mapped-types';
import { CreateEmpleadoDto } from './create.empleado.dto.js';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateEmpleadoDto extends PartialType(CreateEmpleadoDto) {
  @ApiProperty({
    description: 'Nombre del empleado',
    example: 'Juan Perez',
  })
  nombre: string;

  @ApiProperty({
    description: 'Cargo del empleado',
    example: 'Cocinero',
  })
  cargo: string;

  @ApiProperty({
    description: 'Teléfono del empleado',
    example: '1234567890',
  })
  telefono?: string;
}
