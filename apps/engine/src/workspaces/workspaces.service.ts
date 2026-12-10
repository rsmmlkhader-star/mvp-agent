import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';

@Injectable()
export class WorkspacesService {
  constructor(private readonly prisma: PrismaService) {}

  findForMember(userId: string, workspaceId: string) {
    return this.prisma.workspace
      .findFirst({
        where: {
          id: workspaceId,
          memberships: { some: { userId } },
        },
        select: {
          id: true,
          businessName: true,
          country: true,
          timezone: true,
          memberships: {
            where: { userId },
            select: { role: true },
          },
        },
      })
      .then((workspace) => {
        if (!workspace) {
          throw new NotFoundException('Workspace not found');
        }
        return workspace;
      });
  }
}
