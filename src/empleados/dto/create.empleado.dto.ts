import { ApiProperty } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateEmpleadoDto {
  @ApiProperty({
    description: 'Nombre del empleado',
    example: 'Juan Perez',
  })
  @IsString()
  @IsNotEmpty({ message: 'El nombre es obligatorio' })
  @MaxLength(100, {
    message: 'El nombre no puede superar los $constraint1 caracteres',
  })
  nombre: string;

  @ApiProperty({
    description: 'Cargo del empleado',
    example: 'Cocinero',
  })
  @IsString()
  @IsNotEmpty({ message: 'El nombre es obligatorio' })
  @MaxLength(100, {
    message: 'El nombre no puede superar los $constraint1 caracteres',
  })
  cargo: string;

  @ApiProperty({
    description: 'Teléfono del empleado',
    example: '1234567890',
  })
  @IsString()
  @IsOptional()
  @MaxLength(20, {
    message: 'El teléfono no puede superar los $constraint1 caracteres',
  })
  telefono?: string;
}