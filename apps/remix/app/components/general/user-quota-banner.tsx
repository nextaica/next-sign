import { DO_NOT_INVALIDATE_QUERY_ON_MUTATION, SKIP_QUERY_BATCH_META } from '@documenso/lib/constants/trpc';
import { trpc } from '@documenso/trpc/react';
import { cn } from '@documenso/ui/lib/utils';
import { AlertTriangle } from 'lucide-react';

export const UserQuotaBanner = () => {
  const { data: quota } = trpc.profile.getQuotaUsage.useQuery(undefined, {
    ...DO_NOT_INVALIDATE_QUERY_ON_MUTATION,
    ...SKIP_QUERY_BATCH_META,
    refetchInterval: 1000 * 60,
    refetchIntervalInBackground: false,
  });

  if (!quota || quota.isUnlimited) {
    return null;
  }

  const templateLimit = quota.templates.limit;
  const documentLimit = quota.documentsThisMonth.limit;

  const isTemplateExceeded = templateLimit !== null && quota.templates.used >= templateLimit;
  const isDocumentExceeded = documentLimit !== null && quota.documentsThisMonth.used >= documentLimit;
  const isAnyExceeded = isTemplateExceeded || isDocumentExceeded;

  const isTemplateNearing =
    templateLimit !== null && !isTemplateExceeded && quota.templates.used / templateLimit >= 0.8;
  const isDocumentNearing =
    documentLimit !== null && !isDocumentExceeded && quota.documentsThisMonth.used / documentLimit >= 0.8;
  const isAnyNearing = isTemplateNearing || isDocumentNearing;

  return (
    <div
      className={cn('border-b text-xs', {
        'bg-destructive text-destructive-foreground': isAnyExceeded,
        'bg-yellow-100 text-yellow-900 dark:bg-yellow-900/40 dark:text-yellow-200': !isAnyExceeded && isAnyNearing,
        'bg-muted/40 text-muted-foreground': !isAnyExceeded && !isAnyNearing,
      })}
    >
      <div className="mx-auto flex max-w-screen-xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-1.5 md:px-8">
        <div className="flex items-center gap-x-2">
          {(isAnyExceeded || isAnyNearing) && <AlertTriangle className="h-3.5 w-3.5 shrink-0" />}

          <span>
            {isAnyExceeded
              ? 'Free account quota reached.'
              : isAnyNearing
                ? 'Approaching free account quota.'
                : 'Free account usage'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-medium">
          {templateLimit !== null && (
            <span>
              Templates: {quota.templates.used} / {templateLimit}
            </span>
          )}

          {documentLimit !== null && (
            <span>
              Documents this month: {quota.documentsThisMonth.used} / {documentLimit}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
