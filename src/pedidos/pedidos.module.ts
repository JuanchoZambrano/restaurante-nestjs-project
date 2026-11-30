import { Module } from '@nestjs/common';
import { PedidosService } from './pedidos.service.js';
import { PedidosController } from './pedidos.controller.js';
import { ClientesModule } from '../clientes/clientes.module.js';
import { EmpleadosModule } from '../empleados/empleados.module.js';

@Module({
  imports: [ClientesModule, EmpleadosModule],
  controllers: [PedidosController],
  providers: [PedidosService],
})
export class PedidosModule {}
