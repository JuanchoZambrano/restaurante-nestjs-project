import { Module } from '@nestjs/common';
import { PedidosService } from './pedidos.service.js';
import { PedidosController } from './pedidos.controller.js';
import { ClientesService } from '../clientes/clientes.service.js';
import { EmpleadosService } from '../empleados/empleados.service.js';

@Module({
  imports: [ClientesService, EmpleadosService],
  controllers: [PedidosController],
  providers: [PedidosService],
})
export class PedidosModule {}
