import { JwtService, JwtSignOptions } from '@nestjs/jwt';
import {
  Injectable,
  ConflictException,
  UnauthorizedException,
  BadRequestException
} from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import { PrismaService } from '../prisma/prisma.service.js';
import { RegisterDto } from './dto/register.usuario.dto.js';
import { LoginDto } from './dto/login.usuario.dto.js';
import { ConfigService } from '@nestjs/config';
import { Prisma } from '../../generated/prisma/client.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async register(dto: RegisterDto) {
    const { password, ...userData } = dto;

    const existingEmail = await this.prisma.usuario.findUnique({
      where: { correo: userData.correo },
      select: { id: true },
    });

    if (existingEmail) {
      throw new ConflictException('El correo ya está registrado');
    }

    const usingEmpleadoId = await this.prisma.usuario.findUnique({
      where: { empleadoId: userData.empleadoId },
      select: { id: true },
    });

    if (usingEmpleadoId) {
      throw new ConflictException('El Id de empleado ya está en uso');
    }

    try {
      const passwordHash = await bcrypt.hash(password, 10);
      const user = await this.prisma.usuario.create({
        data: { ...userData, password: passwordHash },
        select: { id: true, nombre: true, correo: true, rol: true },
      });
      return user;
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2002') {
          throw new ConflictException(
            'El correo o el Id de empleado ya está en uso',
          );
        }
        if (error.code === 'P2003') {
          throw new BadRequestException('El empleado especificado no existe');
        }
      }
      throw error;
    }
  }

  async login(dto: LoginDto) {
    const user = await this.prisma.usuario.findUnique({
      where: { correo: dto.correo },
    });

    if (!user) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const isPasswordValid = await bcrypt.compare(dto.password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const jwtSecret = this.configService.getOrThrow<string>('JWT_SECRET');
    const jwtExpiresIn =
      this.configService.getOrThrow<string>('JWT_EXPIRES_IN');

    const signOptions: JwtSignOptions = {
      secret: jwtSecret,
      expiresIn: jwtExpiresIn as JwtSignOptions['expiresIn'],
    };

    const payload = {
      id: user.id,
      correo: user.correo,
      rol: user.rol,
    };

    const token = await this.jwtService.signAsync(payload, signOptions);
    return { token };
  }
}
