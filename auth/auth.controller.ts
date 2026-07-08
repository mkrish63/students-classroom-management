import { Controller, Post, Body, Get, Req, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('signup')
  async signup(@Body() body: any) { return this.authService.signup(body); }

  @Post('signin')
  async signin(@Body() body: any) { return this.authService.signin(body); }

  @Get('me')
  @UseGuards(AuthGuard('jwt'))
  async me(@Req() req: any) { return this.authService.me(req.user.id); }
}
