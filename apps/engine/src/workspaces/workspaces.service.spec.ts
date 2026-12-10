import { NotFoundException } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { WorkspacesService } from './workspaces.service';

describe('WorkspacesService tenant isolation', () => {
  it('does not return a workspace when the requester is not a member', async () => {
    const findFirst = jest.fn().mockResolvedValue(null);
    const prisma = { workspace: { findFirst } } as unknown as PrismaService;
    const service = new WorkspacesService(prisma);

    await expect(service.findForMember('user-in-workspace-a', 'workspace-b')).rejects.toThrow(
      NotFoundException,
    );
    expect(findFirst).toHaveBeenCalledWith(
      expect.objectContaining({
        where: {
          id: 'workspace-b',
          memberships: { some: { userId: 'user-in-workspace-a' } },
        },
      }),
    );
  });
});
