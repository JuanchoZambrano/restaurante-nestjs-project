import { PartialType } from '@nestjs/mapped-types';
import { CreateCategoriaDto } from './create.categoria.dto.js';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateCategoriaDto extends PartialType(CreateCategoriaDto) {
  @ApiProperty({
    description: 'Nombre de la categoria',
    example: 'Bebidas',
  })
  nombre: string;

  @ApiProperty({
    description: 'Descripción de la categoria',
    example: 'Bebidas frías y calientes',
  })
  descripcion?: string;
}
