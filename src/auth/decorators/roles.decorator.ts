//trae la función de NestJS que permite adjuntar información extra (metadatos) a clases o métodos sin alterar su comportamiento normal.
import { SetMetadata } from '@nestjs/common'

//exporta un decorador llamado Roles que acepta un número variable de argumentos de tipo string (roles) y
//SetMetadata para adjuntar estos roles como metadatos a la clase.
// esto me deja usar seguridad o permisos basado en roles en una app con  NestJS.
export const Roles = (...roles: string[]) => SetMetadata('roles', roles)