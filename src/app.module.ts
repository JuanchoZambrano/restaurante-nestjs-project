import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { envValidationSchema } from './config/env.validation.js';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { ClientesModule } from './clientes/clientes.module.js';
import { EmpleadosModule } from './empleados/empleados.module.js';
import { CategoriasModule } from './categorias/categorias.module.js';
import { IngredientesModule } from './ingredientes/ingredientes.module.js';
import { ProveedoresModule } from './proveedores/proveedores.module.js';
import { ProveedorIngredienteModule } from './proveedor-ingrediente/proveedor-ingrediente.module.js';
import { PedidosModule } from './pedidos/pedidos.module.js';
import { PlatosModule } from './platos/platos.module.js';
import { DetallePedidosModule } from './detallePedidos/detallePedidos.module.js';
import { PlatoIngredientesModule } from './platoIngredientes/platoIngredientes.module.js';
import { AuthModule } from './auth/auth.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: envValidationSchema,
      validationOptions: {
        libraryOptions: {
          allowUnknown: true,
          abortEarly: false,
        },
      },
    }),
    PrismaModule,
    ClientesModule,
    EmpleadosModule,
    CategoriasModule,
    IngredientesModule,
    ProveedoresModule,
    ProveedorIngredienteModule,
    PedidosModule,
    PlatosModule,
    DetallePedidosModule,
    PlatoIngredientesModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}