import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import type {
  AuthCredentials,
  AuthResponse,
  RefreshTokenRequest,
  UserProfile,
} from '@personal-portfolio/shared';
import { UsersService } from '../users/users.service';
import * as argon2 from 'argon2';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async validateUser(email: string, pass: string): Promise<UserProfile | null> {
    const user = await this.usersService.findByEmail(email);
    if (user && await argon2.verify(user.password, pass)) {
      return user;
    }
    return null;
  }

  async login(authCredentials: AuthCredentials): Promise<AuthResponse> {
    const user = await this.validateUser(authCredentials.email, authCredentials.password);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }
    const payload = { email: user.email, sub: user.id };
    return {
      accessToken: this.jwtService.sign(payload),
      refreshToken: this.jwtService.sign(payload, { expiresIn: '7d' }),
    };
  }

  async register(authCredentials: AuthCredentials): Promise<UserProfile> {
    const hashedPassword = await argon2.hash(authCredentials.password);
    const user = await this.usersService.create({
      ...authCredentials,
      password: hashedPassword,
    });

    const { password: _password, ...profile } = user;
    return profile;
  }

  async getProfile(userId: number): Promise<UserProfile> {
    const user = await this.usersService.findById(userId);
    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    const { password: _password, ...profile } = user;
    return profile;
  }

  async refreshToken(refreshTokenRequest: RefreshTokenRequest): Promise<AuthResponse> {
    const payload = this.jwtService.verify(refreshTokenRequest.refreshToken);
    const user = await this.usersService.findById(payload.sub);
    if (!user) {
      throw new UnauthorizedException('Invalid refresh token');
    }
    return {
      accessToken: this.jwtService.sign({ email: user.email, sub: user.id }),
      refreshToken: this.jwtService.sign({ email: user.email, sub: user.id }, { expiresIn: '7d' }),
    };
  }
}
