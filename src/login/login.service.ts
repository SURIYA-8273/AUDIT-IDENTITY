import { Injectable, HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

import { AppException } from '../filters/exceptions/app.exception';
import { ErrorCodes } from '../common/constants/error-codes';
import { ApiResponse } from '../interfaces/api-response.interface';
import { successResponse } from '../common/helpers/response.helper';

import { LoginDto } from './dto/login.dto';
import { User } from './entities/user.entity';

@Injectable()
export class LoginService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async login(
    loginDto: LoginDto,
  ): Promise<ApiResponse<{ id: number; email: string }>> {
    const { email, password } = loginDto;

    const user = await this.userRepository.findOne({
      where: { email },
    });

    if (!user) {
      throw new AppException(
        'User not found',
        ErrorCodes.RECORD_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      throw new AppException(
        'Invalid credentials',
        ErrorCodes.INVALID_CREDENTIALS,
        HttpStatus.UNAUTHORIZED,
      );
    }

    return successResponse('Login successful', {
      id: user.id,
      email: user.email,
    });
  }
}
