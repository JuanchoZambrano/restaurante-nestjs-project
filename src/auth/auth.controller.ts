import { Post, Body, Controller } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { RegisterDto } from './dto/register.usuario.dto.js';
import { LoginDto } from './dto/login.usuario.dto.js';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  //se recibe la info del body y se valida deacuerdo al dtoregister
  @ApiOperation({ summary: 'Registrar un nuevo usuario' })
  @ApiResponse({ status: 201, description: 'The record has been successfully created.'})
  @ApiResponse({ status: 409, description: 'Conflict. The email is already registered.'})
  @Post('register')
  async register(@Body() dto: RegisterDto) {
    return await this.authService.register(dto);
  }

  //recibe el body para ingresar y usa login.dto para validar y retornar token
  @ApiOperation({ summary: 'Iniciar sesión de un usuario' })
  @ApiResponse({ status: 200, description: 'User logged in successfully.'})
  @ApiResponse({ status: 401, description: 'Invalid credentials.'})
  @Post('login')
  async login(@Body() dto: LoginDto) {
    return await this.authService.login(dto);
  }
}
