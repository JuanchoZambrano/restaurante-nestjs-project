import { PartialType } from '@nestjs/mapped-types';
import { CreateClienteDto } from './create.cliente.dto.js';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateClienteDto extends PartialType(CreateClienteDto) {
  @ApiProperty({
    description: 'Nombre del cliente',
    example: 'Juan Perez',
  })
  nombre?: string;

  @ApiProperty({
    description: 'Teléfono del cliente',
    example: '1234567890',
  })
  telefono?: string;

  @ApiProperty({
    description: 'Correo electrónico del cliente',
    example: 'juan.perez@example.com',
  })
  correo?: string;
}
