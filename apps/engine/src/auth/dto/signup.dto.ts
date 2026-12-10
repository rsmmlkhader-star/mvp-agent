import { IsEmail, IsString, MinLength, MaxLength, Matches } from 'class-validator';

export class SignupDto {
  @IsEmail()
  @MaxLength(320)
  email!: string;

  @IsString()
  @MinLength(12)
  @MaxLength(72)
  password!: string;

  @IsString()
  @MinLength(1)
  @MaxLength(200)
  businessName!: string;

  @IsString()
  @Matches(/^[A-Za-z]{2}$/)
  country!: string;

  @IsString()
  @MinLength(1)
  @MaxLength(100)
  timezone!: string;
}
