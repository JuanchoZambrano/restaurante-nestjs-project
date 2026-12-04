import { Post, Body, Controller } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { RegisterDto } from './dto/register.usuario.dto.js';
import { LoginDto } from './dto/login.usuario.dto.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  //se recibe la info del body y se valida deacuerdo al dtoregister
  @Post('register')
  async register(@Body() dto: RegisterDto) {
    return await this.authService.register(dto);
  }

  //recibe el body para ingresar y usa login.dto para validar y retornar token
  @Post('login')
  async login(@Body() dto: LoginDto) {
    return await this.authService.login(dto);
  }
}
