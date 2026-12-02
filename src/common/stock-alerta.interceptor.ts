import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable, from } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class StockAlertaInterceptor implements NestInterceptor {
  private readonly UMBRAL_STOCK_BAJO = 5;

  constructor(private readonly prisma: PrismaService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();

    if (!['POST', 'PATCH', 'PUT'].includes(request.method)) {
      return next.handle();
    }

    return next.handle().pipe(
      switchMap((respuesta) => from(this.evaluarStockPedido(respuesta))),
    );
  }

  private async evaluarStockPedido(respuesta: any) {
    const pedido = respuesta?.pedido ?? respuesta?.data ?? respuesta;
    const pedidoId = pedido?.id;

    if (!pedidoId) {
      return respuesta;
    }

    const detalles = await this.prisma.detallePedido.findMany({
      where: { pedidoId },
      include: {
        plato: {
          include: {
            ingredientes: {
              include: {
                ingrediente: true,
              },
            },
          },
        },
      },
    });

    const ingredientesMap = new Map<
      number,
      {
        id: number;
        nombre: string;
        stockActual: number;
        unidadMedida: string;
      }
    >();

    for (const detalle of detalles) {
      for (const rel of detalle.plato?.ingredientes ?? []) {
        const ing = rel.ingrediente;
        if (ing && !ingredientesMap.has(ing.id)) {
          ingredientesMap.set(ing.id, {
            id: ing.id,
            nombre: ing.nombre,
            stockActual: Number(ing.stockActual ?? 0),
            unidadMedida: ing.unidadMedida,
          });
        }
      }
    }

    const alertasInventario = Array.from(ingredientesMap.values())
      .filter((ing) => ing.stockActual <= this.UMBRAL_STOCK_BAJO)
      .map((ing) => ({
        ingredienteId: ing.id,
        nombre: ing.nombre,
        stockActual: ing.stockActual,
        unidadMedida: ing.unidadMedida,
        nivel: ing.stockActual <= 0 ? 'AGOTADO' : 'STOCK_BAJO',
        mensaje:
          ing.stockActual <= 0
            ? `¡Agotado! ${ing.nombre} tiene 0 ${ing.unidadMedida} disponibles.`
            : `Stock bajo en ${ing.nombre}: quedan ${ing.stockActual} ${ing.unidadMedida}.`,
      }));

    return {
      ...respuesta,
      tieneAlertasStock: alertasInventario.length > 0,
      alertasInventario,
    };
  }
}