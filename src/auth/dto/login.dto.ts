// IsEmail, IsNotEmpty, IsStrin importa para que se valide el correo , para que no este vacio y que sea un String
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';


// envia la clase afuera de este archivo
export class LoginDto {
  @IsEmail()
  correo: string;

  @IsString()
  @IsNotEmpty()
  password: string;
}