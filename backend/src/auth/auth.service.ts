
import {
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto.js';

@Injectable()
export class AuthService {
  constructor(
    private configService: ConfigService,
    private jwtService: JwtService,
  ) {}

  async login(dto: LoginDto) {
    const email = this.configService.get<string>('DEMO_EMAIL');
    const password = this.configService.get<string>('DEMO_PASSWORD');

    if (dto.email !== email || dto.password !== password) {
      throw new UnauthorizedException('Email atau password salah');
    }

    const payload = {
      sub: dto.email,
      email: dto.email,
    };

    return {
      access_token: await this.jwtService.signAsync(payload),
      token_type: 'Bearer',
    };
  }
}
