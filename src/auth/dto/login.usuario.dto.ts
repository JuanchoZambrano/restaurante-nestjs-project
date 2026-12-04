<<<<<<< HEAD
//
=======
import { ApiProperty } from '@nestjs/swagger';
>>>>>>> e33be2498818d28dc11c0b76320e00bcd52b4cf1
import { IsString, IsNotEmpty, MaxLength, IsEmail } from 'class-validator';

//exporta la clase y valida asi el largo del correo
export class LoginDto {
  @ApiProperty({
    description: 'Correo electrónico del usuario',
    example: 'juan.perez@example.com',
  })
  @IsEmail({}, { message: 'El correo no tiene un formato válido' })
  @MaxLength(120, {
    message: 'El correo no puede superar los $constraint1 caracteres',
  })
  correo!: string;

<<<<<<< HEAD
  //valida que la contraseña no este vacia y no supere el tope de caracteres
=======
  @ApiProperty({
    description: 'Contraseña del usuario',
    example: 'miContraseñaSegura123',
  })
>>>>>>> e33be2498818d28dc11c0b76320e00bcd52b4cf1
  @IsString()
  @IsNotEmpty({ message: 'La contraseña es obligatoria' })
  @MaxLength(255, {
    message: 'La contraseña no puede superar los $constraint1 caracteres',
  })
  password!: string;
}
