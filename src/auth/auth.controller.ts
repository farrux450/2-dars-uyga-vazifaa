import { Controller, Post, Body, HttpCode } from '@nestjs/common';
import { AuthService } from './auth.service';
import { loginDto, registerDto, verifyDto } from './dto/create-auth.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  @HttpCode(201)
  @Post("register")
  register(@Body() registerDto: registerDto) {
    return this.authService.register(registerDto);
  }

  @HttpCode(200)
  @Post("verify")
  verifyDto(@Body() verifyDto: verifyDto) {
    return this.authService.verify(verifyDto);
  }

  @HttpCode(200)
  @Post("verify")
  login(@Body() loginDto: loginDto) {
    return this.authService.login(loginDto);
  }
}