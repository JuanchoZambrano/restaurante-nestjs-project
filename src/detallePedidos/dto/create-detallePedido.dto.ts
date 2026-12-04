import { IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateDetallePedidoDto {
  @ApiProperty({
    description: 'Id del pedido',
    example: 1,
  })
  @IsNumber()
  pedidoId: number;

  @ApiProperty({
    description: 'Id del plato',
    example: 1,
  })
  @IsNumber()
  platoId: number;

  @ApiProperty({
    description: 'Cantidad de unidades del plato',
    example: 1,
  })
  @IsNumber()
  cantidad: number;

  @ApiProperty({
    description: 'Precio del plato',
    example: 1,
  })
  @IsNumber()
  precioUnitario: number;
}
