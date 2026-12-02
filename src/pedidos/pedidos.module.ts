import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module.js';
import { ClientesModule } from '../clientes/clientes.module.js';
import { EmpleadosModule } from '../empleados/empleados.module.js';
import { PedidosController } from './pedidos.controller.js';
import { PedidosService } from './pedidos.service.js';
import { StockAlertaInterceptor } from '../common/stock-alerta.interceptor.js';

@Module({
  imports: [PrismaModule, ClientesModule, EmpleadosModule],
  controllers: [PedidosController],
  providers: [PedidosService, StockAlertaInterceptor],
  exports: [PedidosService],
})
export class PedidosModule {}