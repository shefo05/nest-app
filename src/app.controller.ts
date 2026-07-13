import {
  BadRequestException,
  Body,
  Controller,
  Get,
  HttpCode,
  Next,
  Post,
  Req,
  Res,
} from '@nestjs/common';
import { AppService } from './app.service';
import type { NextFunction, Request, Response } from 'express';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(@Res({ passthrough: true }) res: Response) {
    return { message: 'hello world', success: true };
  }

  @Get('auth/login')
    @HttpCode(201)
  login(@Body() body: { email: string; password: string }) {
    let x = true;
    if (!x) throw new BadRequestException('invalid credentials');
    return { token: '1234' };
  }
}
