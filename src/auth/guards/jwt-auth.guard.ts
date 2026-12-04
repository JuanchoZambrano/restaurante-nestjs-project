//el guard se encarga de proteger las rutas verificando que lo que se solicite lleve el token JWT y luego usa la ruta
import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common'
import jwt from 'jsonwebtoken'

@Injectable()
export class JwtAuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest()
    const header = request.headers.authorization

    if (!header || !header.startsWith('Bearer ')) {
      throw new UnauthorizedException('Token no proporcionado')
    }

    try {
      request.user = jwt.verify(header.split(' ')[1], process.env.JWT_SECRET as string)
      return true
    } catch {
      throw new UnauthorizedException('Token inválido o expirado')
    }
  }
}