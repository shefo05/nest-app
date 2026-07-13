import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { Request } from 'express';

export const user = createParamDecorator(
  (data: string, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    return data ? request.user[data] : request.user;
  },
);
