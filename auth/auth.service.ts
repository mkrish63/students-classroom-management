import { Injectable, ConflictException, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcryptjs';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async signup(data: any) {
    const { email, name, password, role, school } = data;
    const existing = await this.prisma.user.findUnique({ where: { email: email.toLowerCase() } });
    if (existing) throw new ConflictException('Email already registered');
    const hashedPassword = await bcrypt.hash(password, 10);
    const color = ['#1a73e8','#e91e63','#34a853','#f9ab00','#9c27b0','#00796b','#d32f2f','#0097a7'][Math.floor(Math.random() * 8)];
    const user = await this.prisma.user.create({ data: { name, email: email.toLowerCase(), password: hashedPassword, role: role || 'teacher', school, color } });
    const token = this.jwtService.sign({ id: user.id, email: user.email, name: user.name, role: user.role });
    return { token, user: { id: user.id, name: user.name, email: user.email, role: user.role } };
  }

  async signin(data: any) {
    const { email, password } = data;
    const user = await this.prisma.user.findUnique({ where: { email: email.toLowerCase() } });
    if (!user || !(await bcrypt.compare(password, user.password))) throw new UnauthorizedException('Invalid email or password');
    const token = this.jwtService.sign({ id: user.id, email: user.email, name: user.name, role: user.role });
    return { token, user: { id: user.id, name: user.name, email: user.email, role: user.role } };
  }

  async me(userId: string) {
    return { user: await this.prisma.user.findUnique({ where: { id: userId }, select: { id: true, name: true, email: true, role: true, school: true, color: true } }) };
  }
}
