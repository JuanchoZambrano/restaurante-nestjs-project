import { Type } from 'class-transformer';
import {
  IsArray,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  Min,
  ValidateNested,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class DetallePedidoItemDto {
  @IsInt()
  @Min(1)
  platoId: number;

  @IsInt()
  @Min(1)
  cantidad: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  precioUnitario?: number;
}

export class CreatePedidoDto {
  @ApiProperty({
    description: 'Id del cliente',
    example: 1,
  })
  @IsInt()
  @Min(1)
  clienteId: number;

  @ApiProperty({
    description: 'Id del empleado',
    example: 1,
  })
  @IsInt()
  @Min(1)
  empleadoId: number;

  @IsOptional()
  @IsString()
  estado?: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  total?: number;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => DetallePedidoItemDto)
  detalles?: DetallePedidoItemDto[];
}
