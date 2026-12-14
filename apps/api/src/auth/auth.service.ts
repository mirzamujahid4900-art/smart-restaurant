import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwt: JwtService,
  ) {}

  async login(email: string, password: string) {
    const user = await this.prisma.user.findUnique({
      where: { email: email.toLowerCase().trim() },
      include: { role: true },
    });

    if (!user) throw new UnauthorizedException('Invalid email or password');

    const hash = (user as any).passwordHash ?? (user as any).password;
    if (!hash) throw new UnauthorizedException('Invalid email or password');

    const ok = await bcrypt.compare(password, hash);
    if (!ok) throw new UnauthorizedException('Invalid email or password');

    const payload = {
      sub: user.id,
      email: user.email,
      role: (user as any).role?.name ?? (user as any).role ?? 'USER',
    };

    return {
      access_token: await this.jwt.signAsync(payload),
      user: {
        id: user.id,
        email: user.email,
        name: (user as any).name,
        role: payload.role,
      },
    };
  }
}