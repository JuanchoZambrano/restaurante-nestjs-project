//
import { IsString, IsNotEmpty, MaxLength, IsEmail } from 'class-validator';

//exporta la clase y valida asi el largo del correo
export class LoginDto {
  @IsEmail({}, { message: 'El correo no tiene un formato válido' })
  @MaxLength(120, {
    message: 'El correo no puede superar los $constraint1 caracteres',
  })
  correo!: string;

  //valida que la contraseña no este vacia y no supere el tope de caracteres
  @IsString()
  @IsNotEmpty({ message: 'La contraseña es obligatoria' })
  @MaxLength(255, {
    message: 'La contraseña no puede superar los $constraint1 caracteres',
  })
  password!: string;
}
