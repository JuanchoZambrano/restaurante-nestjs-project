import { IsString, IsNotEmpty, IsNumber, IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreatePlatoDto {
  @ApiProperty({
    description: 'Nombre del plato',
    example: 'Jugo',
  })
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @ApiProperty({
    description: 'Descripción del plato',
    example: 'Maracuya con mango',
  })
  @IsString()
  descripcion: string;

  @ApiProperty({
    description: 'Precio del plato',
    example: 5,
  })
  @IsNumber()
  precio: number;

  @ApiProperty({
    description: 'Disponibilidad del plato',
    example: true,
  })
  @IsBoolean()
  disponible: boolean;

  @ApiProperty({
    description: 'Categoria a la que pertenece el plato',
    example: 1,
  })
  @IsNumber()
  categoriaId: number;
}
