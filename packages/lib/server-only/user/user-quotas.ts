import { prisma } from '@documenso/prisma';
import { EnvelopeType, Role } from '@prisma/client';

import { AppError, AppErrorCode } from '../../errors/app-error';
import { currentMonthlyPeriod } from '../../universal/monthly-period';

export type AssertUserTemplateQuotaOptions = {
  userId: number;
};

export const assertUserTemplateQuota = async ({ userId }: AssertUserTemplateQuotaOptions): Promise<void> => {
  if (process.env.DANGEROUS_BYPASS_RATE_LIMITS === 'true') {
    return;
  }

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      roles: true,
      templateQuota: true,
    },
  });

  if (!user || user.roles.includes(Role.ADMIN) || user.templateQuota === null) {
    return;
  }

  const activeTemplateCount = await prisma.envelope.count({
    where: {
      userId: user.id,
      type: EnvelopeType.TEMPLATE,
      deletedAt: null,
    },
  });

  if (activeTemplateCount >= user.templateQuota) {
    throw new AppError(AppErrorCode.TOO_MANY_REQUESTS, {
      message: `Template limit reached (${user.templateQuota} active templates).`,
      userMessage: `You have reached your template limit (${user.templateQuota} active templates). Please delete an existing template before creating a new one.`,
    });
  }
};

export type AssertUserMonthlyDocumentQuotaOptions = {
  userId: number;
  count?: number;
};

export const assertUserMonthlyDocumentQuota = async ({
  userId,
  count = 1,
}: AssertUserMonthlyDocumentQuotaOptions): Promise<void> => {
  if (process.env.DANGEROUS_BYPASS_RATE_LIMITS === 'true' || count <= 0) {
    return;
  }

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      roles: true,
      monthlyDocumentQuota: true,
    },
  });

  if (!user) {
    return;
  }

  const period = currentMonthlyPeriod();

  // Admins and unlimited users still record monthly stats for observability, without blocking.
  if (user.roles.includes(Role.ADMIN) || user.monthlyDocumentQuota === null) {
    await prisma.userMonthlyStat.upsert({
      where: {
        userId_period: {
          userId: user.id,
          period,
        },
      },
      update: {
        documentCount: { increment: count },
      },
      create: {
        userId: user.id,
        period,
        documentCount: count,
      },
    });

    return;
  }

  if (user.monthlyDocumentQuota === 0) {
    throw new AppError(AppErrorCode.TOO_MANY_REQUESTS, {
      message: 'Monthly document limit reached (0 documents/month).',
      userMessage: 'Your account is not permitted to create new documents.',
    });
  }

  // Ensure the monthly stat row exists, then atomically increment only if within quota.
  await prisma.userMonthlyStat.upsert({
    where: {
      userId_period: {
        userId: user.id,
        period,
      },
    },
    update: {},
    create: {
      userId: user.id,
      period,
      documentCount: 0,
    },
  });

  const updatedRows = await prisma.$executeRaw`
    UPDATE "UserMonthlyStat"
    SET "documentCount" = "documentCount" + ${count}, "updatedAt" = NOW()
    WHERE "userId" = ${user.id}
      AND "period" = ${period}
      AND "documentCount" + ${count} <= ${user.monthlyDocumentQuota}
  `;

  if (updatedRows === 0) {
    throw new AppError(AppErrorCode.TOO_MANY_REQUESTS, {
      message: `Monthly document limit reached (${user.monthlyDocumentQuota} documents/month).`,
      userMessage: `You have reached your monthly document limit (${user.monthlyDocumentQuota} documents/month). Your quota resets on the 1st of next month (UTC).`,
    });
  }
};

export type UserQuotaUsage = {
  isUnlimited: boolean;
  templates: {
    used: number;
    limit: number | null;
  };
  documentsThisMonth: {
    used: number;
    limit: number | null;
    period: string;
  };
};

export const getUserQuotaUsage = async ({ userId }: { userId: number }): Promise<UserQuotaUsage> => {
  const period = currentMonthlyPeriod();

  const [user, activeTemplateCount, monthlyStat] = await Promise.all([
    prisma.user.findUnique({
      where: { id: userId },
      select: {
        roles: true,
        templateQuota: true,
        monthlyDocumentQuota: true,
      },
    }),
    prisma.envelope.count({
      where: {
        userId,
        type: EnvelopeType.TEMPLATE,
        deletedAt: null,
      },
    }),
    prisma.userMonthlyStat.findUnique({
      where: {
        userId_period: {
          userId,
          period,
        },
      },
      select: {
        documentCount: true,
      },
    }),
  ]);

  const isAdmin = user?.roles.includes(Role.ADMIN) ?? false;
  const templateLimit = isAdmin ? null : (user?.templateQuota ?? null);
  const monthlyDocumentLimit = isAdmin ? null : (user?.monthlyDocumentQuota ?? null);

  return {
    isUnlimited: isAdmin || (templateLimit === null && monthlyDocumentLimit === null),
    templates: {
      used: activeTemplateCount,
      limit: templateLimit,
    },
    documentsThisMonth: {
      used: monthlyStat?.documentCount ?? 0,
      limit: monthlyDocumentLimit,
      period,
    },
  };
};
