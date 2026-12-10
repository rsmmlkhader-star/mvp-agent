import { Controller, Get, Param, Request, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Request as ExpressRequest } from 'express';
import { JwtPayload } from '../auth/jwt.strategy';
import { WorkspacesService } from './workspaces.service';

type AuthenticatedRequest = ExpressRequest & { user: JwtPayload };

@Controller('workspaces')
@UseGuards(AuthGuard('jwt'))
export class WorkspacesController {
  constructor(private readonly workspaces: WorkspacesService) {}

  @Get(':workspaceId')
  findOne(@Param('workspaceId') workspaceId: string, @Request() request: AuthenticatedRequest) {
    return this.workspaces.findForMember(request.user.sub, workspaceId);
  }
}
