import crypto from 'node:crypto';

import { AppError, AppErrorCode } from '@documenso/lib/errors/app-error';
import { prisma } from '@documenso/prisma';
import { z } from 'zod';

import { adminProcedure } from '../trpc';

const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

const generateInviteCode = () => {
  const randomPart = (length: number) => {
    const bytes = crypto.randomBytes(length);
    let result = '';
    for (let i = 0; i < length; i++) {
      result += CODE_ALPHABET[bytes[i] % CODE_ALPHABET.length];
    }
    return result;
  };

  return `NEXT-${randomPart(4)}-${randomPart(4)}`;
};

export const findInviteCodesRoute = adminProcedure.query(async () => {
  const inviteCodes = await prisma.signupInviteCode.findMany({
    orderBy: {
      createdAt: 'desc',
    },
  });

  return {
    inviteCodes,
  };
});

export const createInviteCodeRoute = adminProcedure
  .input(
    z.object({
      code: z.string().trim().max(64).optional(),
      note: z.string().trim().max(255).optional(),
      maxUses: z.number().int().min(1).max(10000).default(1),
      expiresInDays: z.number().int().min(1).max(3650).nullable().optional(),
    }),
  )
  .mutation(async ({ input, ctx }) => {
    const normalizedCode = input.code && input.code.length > 0 ? input.code.toUpperCase() : generateInviteCode();

    const existing = await prisma.signupInviteCode.findUnique({
      where: {
        code: normalizedCode,
      },
    });

    if (existing) {
      throw new AppError(AppErrorCode.ALREADY_EXISTS, {
        message: 'An invitation code with this value already exists.',
      });
    }

    const expiresAt =
      input.expiresInDays && input.expiresInDays > 0
        ? new Date(Date.now() + input.expiresInDays * 24 * 60 * 60 * 1000)
        : null;

    const inviteCode = await prisma.signupInviteCode.create({
      data: {
        code: normalizedCode,
        note: input.note || null,
        maxUses: input.maxUses,
        expiresAt,
        createdByUserId: ctx.user.id,
      },
    });

    return {
      inviteCode,
    };
  });

export const revokeInviteCodeRoute = adminProcedure
  .input(
    z.object({
      id: z.string().min(1),
    }),
  )
  .mutation(async ({ input }) => {
    const inviteCode = await prisma.signupInviteCode.update({
      where: {
        id: input.id,
      },
      data: {
        revokedAt: new Date(),
      },
    });

    return {
      inviteCode,
    };
  });

export const deleteInviteCodeRoute = adminProcedure
  .input(
    z.object({
      id: z.string().min(1),
    }),
  )
  .mutation(async ({ input }) => {
    await prisma.signupInviteCode.delete({
      where: {
        id: input.id,
      },
    });

    return {
      success: true,
    };
  });
