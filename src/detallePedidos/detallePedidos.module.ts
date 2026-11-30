import { Module } from '@nestjs/common';

import { DetallePedidosController } from './detallePedidos.controller.js';
import { DetallePedidosService } from './detallePedidos.service.js';
import { PlatosModule } from '../platos/platos.module.js';

@Module({
  imports: [PlatosModule],
  controllers: [DetallePedidosController],
  providers: [DetallePedidosService],
})
export class DetallePedidosModule {}