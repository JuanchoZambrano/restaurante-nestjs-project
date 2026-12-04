import {
  IsString,
  IsNotEmpty,
  MaxLength,
  IsEmail,
  MinLength,
  IsEnum,
  IsInt,
  Min,
  IsOptional,
} from 'class-validator';
import { Rol } from '../../../generated/prisma/enums.js';
import { ApiProperty } from '@nestjs/swagger';

//valida que el body al registrar un usuario tenga los campos y cumplan con los requisitos.
export class RegisterDto {
  @ApiProperty({
    description: 'Nombre del usuario',
    example: 'Juan Perez',
  })
  @IsString()
  @IsNotEmpty({ message: 'El nombre es obligatorio' })
  @MinLength(3, { message: 'El nombre debe tener mínimo 3 caracteres' })
  @MaxLength(100, {
    message: 'El nombre no puede superar los $constraint1 caracteres',
  })
  nombre!: string;

  @ApiProperty({
    description: 'Correo electrónico del usuario',
    example: 'juan.perez@example.com',
  })
  @IsEmail({}, { message: 'El correo no tiene un formato válido' })
  @IsNotEmpty({ message: 'El correo es obligatorio' })
  @MaxLength(120, {
    message: 'El correo no puede superar los $constraint1 caracteres',
  })
  correo!: string;

  @ApiProperty({
    description: 'Contraseña del usuario',
    example: 'password123',
  })
  @IsString()
  @IsNotEmpty({ message: 'La contraseña es obligatoria' })
  @MinLength(8, {
    message: 'La contraseña debe tener mínimo 8 caracteres',
  })
  @MaxLength(255, {
    message: 'La contraseña no puede superar los $constraint1 caracteres',
  })
  password!: string;



  //valida que el empleado ID no este vacio y tenga un minimo y sea un entero
  @IsInt({ message: 'El empleadoId debe ser un número entero' })
  @Min(1, { message: 'El empleadoId debe ser mayor a 0' })
  @IsNotEmpty({ message: 'El empleadoId es obligatorio' })
  empleadoId!: number;
}
  @ApiProperty({
    description: 'Rol del usuario',
    example: Rol.MESERO,
    enum: Rol,
  })
  @IsNotEmpty({ message: 'El rol es obligatorio' })
  @IsEnum(Rol)
  rol: Rol;
}
