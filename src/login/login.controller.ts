import { Body, Controller, Post } from '@nestjs/common';

import { LoginService } from './login.service';
import { LoginDto } from './dto/login.dto';

@Controller('api/v1/identity')
export class LoginController {
  constructor(private readonly loginService: LoginService) {}

  @Post('userLogin')
  async login(@Body() loginDto: LoginDto) {
    return this.loginService.login(loginDto);
  }
}
