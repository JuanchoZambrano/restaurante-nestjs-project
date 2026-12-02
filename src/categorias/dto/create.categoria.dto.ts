import {
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCategoriaDto {
  @ApiProperty({
    description: 'Nombre de la categoria',
    example: 'Bebidas',
  })
  @IsString()
  @IsNotEmpty({ message: 'El nombre de la categoria es obligatorio.' })
  @MaxLength(100, {
    message:
      'El nombre de la categoria no puede superar los $constraint1 caracteres',
  })
  nombre: string;

  @ApiProperty({
    description: 'Descripción de la categoria',
    example: 'Bebidas frías y calientes',
  })
  @IsString()
  @IsOptional()
  descripcion?: string;
}
