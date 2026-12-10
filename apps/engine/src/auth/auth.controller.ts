import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { SigninDto } from './dto/signin.dto';
import { SignupDto } from './dto/signup.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Post('signup')
  signup(@Body() input: SignupDto) {
    return this.auth.signup(input);
  }

  @Post('signin')
  signin(@Body() input: SigninDto) {
    return this.auth.signin(input);
  }
}
