//el guard se encarga de proteger las rutas verificando que lo que se solicite lleve el token JWT y luego usa la ruta
import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common'
import jwt from 'jsonwebtoken'
import { ConfigService } from '@nestjs/config'

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private readonly configService: ConfigService) {}
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest()
    const header = request.headers.authorization
    const jwbSecret = this.configService.getOrThrow<string>('JWT_SECRET')

    if (!header || !header.startsWith('Bearer ')) {
      throw new UnauthorizedException('Token no proporcionado')
    }

    try {
      request.user = jwt.verify(header.split(' ')[1], jwbSecret)
      return true
    } catch {
      throw new UnauthorizedException('Token inválido o expirado')
    }
  }
}