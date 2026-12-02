
import { JwtService } from '@nestjs/jwt';

import { Injectable, ConflictException, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { PrismaService } from '../prisma/prisma.service.js';
import { RegisterDto } from './dto/register.usuario.dto.js';
import { LoginDto } from './dto/login.usuario.dto.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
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
    if (!user || !(await bcrypt.compare(dto.password, user.password))) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

   const token = await this.jwtService.signAsync(
  { id: user.id, correo: user.correo, rol: user.rol },
  {
    secret: process.env.JWT_SECRET as string,
    expiresIn: '8h',
  },
);
    return { token };
  }
}
