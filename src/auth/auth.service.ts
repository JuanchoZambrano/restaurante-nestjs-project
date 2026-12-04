import { JwtService, JwtSignOptions } from '@nestjs/jwt';
import {
  Injectable,
  ConflictException,
  UnauthorizedException,
} from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import { PrismaService } from '../prisma/prisma.service.js';
import { RegisterDto } from './dto/register.usuario.dto.js';
import { LoginDto } from './dto/login.usuario.dto.js';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async register(dto: RegisterDto) {
    const { password, ...userData } = dto;

    const existingUser = await this.prisma.usuario.findUnique({
      where: { correo: userData.correo },
      select: { id: true },
    });

    if (existingUser) {
      throw new ConflictException('El correo ya está registrado');
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await this.prisma.usuario.create({
      data: { ...userData, password: passwordHash },
      select: { id: true, nombre: true, correo: true, rol: true },
    });
    return user;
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
