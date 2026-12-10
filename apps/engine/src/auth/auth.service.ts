import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { MembershipRole } from '@prisma/client';
import * as bcrypt from 'bcryptjs';
import { PrismaService } from '../database/prisma.service';
import { SigninDto } from './dto/signin.dto';
import { SignupDto } from './dto/signup.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
  ) {}

  async signup(input: SignupDto) {
    const email = input.email.trim().toLowerCase();
    const passwordHash = await bcrypt.hash(input.password, 12);
    const result = await this.prisma.$transaction(async (transaction) => {
      const user = await transaction.user.create({
        data: { email, passwordHash },
        select: { id: true, email: true },
      });
      const workspace = await transaction.workspace.create({
        data: {
          businessName: input.businessName.trim(),
          country: input.country.toUpperCase(),
          timezone: input.timezone,
          memberships: { create: { userId: user.id, role: MembershipRole.OWNER } },
        },
      });
      return { user, workspace };
    });

    return {
      ...result,
      accessToken: await this.jwt.signAsync({ sub: result.user.id }),
    };
  }

  async signin(input: SigninDto) {
    const user = await this.prisma.user.findUnique({
      where: { email: input.email.trim().toLowerCase() },
    });
    if (!user || !(await bcrypt.compare(input.password, user.passwordHash))) {
      throw new UnauthorizedException('Invalid email or password');
    }

    return {
      user: { id: user.id, email: user.email },
      accessToken: await this.jwt.signAsync({ sub: user.id }),
    };
  }
}
