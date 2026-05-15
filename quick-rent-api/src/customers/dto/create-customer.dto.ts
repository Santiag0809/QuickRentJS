import { IsString, IsEmail, IsPhoneNumber, MinLength } from 'class-validator';

export class CreateCustomerDto {
  @IsString()
  @MinLength(3, { message: 'El nombre debe superar las 3 letras' })
  fullName!: string;

  @IsEmail({}, { message: 'El formato del correo no es válido' })
  email!: string;

  @IsString()
  phone!: string;

  @IsString()
  address!: string;
}
