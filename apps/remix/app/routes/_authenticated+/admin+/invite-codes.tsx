import { NEXT_PUBLIC_WEBAPP_URL } from '@documenso/lib/constants/app';
import { trpc as trpcReact } from '@documenso/trpc/react';
import { Button } from '@documenso/ui/primitives/button';
import { Input } from '@documenso/ui/primitives/input';
import { useToast } from '@documenso/ui/primitives/use-toast';
import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { Trans } from '@lingui/react/macro';
import { Ban, Copy, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';

import { SettingsHeader } from '~/components/general/settings-header';

export default function AdminInviteCodesPage() {
  const { _ } = useLingui();
  const { toast } = useToast();

  const [customCode, setCustomCode] = useState('');
  const [maxUses, setMaxUses] = useState('1');
  const [expiresInDays, setExpiresInDays] = useState('');
  const [note, setNote] = useState('');

  const { data, isLoading, refetch } = trpcReact.admin.inviteCode.find.useQuery();

  const { mutateAsync: createInviteCode, isPending: isCreating } = trpcReact.admin.inviteCode.create.useMutation({
    onSuccess: async (res) => {
      setCustomCode('');
      setMaxUses('1');
      setExpiresInDays('');
      setNote('');
      await refetch();

      const signupUrl = `${NEXT_PUBLIC_WEBAPP_URL()}/signup?code=${encodeURIComponent(res.inviteCode.code)}`;
      await navigator.clipboard?.writeText(signupUrl).catch(() => undefined);

      toast({
        title: _(msg`Invite code created`),
        description: _(msg`Code ${res.inviteCode.code} created and signup link copied to clipboard.`),
      });
    },
    onError: (err) => {
      toast({
        title: _(msg`Failed to create invite code`),
        description: err.message,
        variant: 'destructive',
      });
    },
  });

  const { mutateAsync: revokeInviteCode } = trpcReact.admin.inviteCode.revoke.useMutation({
    onSuccess: async () => {
      await refetch();
      toast({
        title: _(msg`Invite code revoked`),
      });
    },
  });

  const { mutateAsync: deleteInviteCode } = trpcReact.admin.inviteCode.delete.useMutation({
    onSuccess: async () => {
      await refetch();
      toast({
        title: _(msg`Invite code deleted`),
      });
    },
  });

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();

    const parsedMaxUses = Math.max(1, Number.parseInt(maxUses, 10) || 1);
    const parsedExpiresInDays = expiresInDays.trim() ? Number.parseInt(expiresInDays, 10) : null;

    await createInviteCode({
      code: customCode.trim() || undefined,
      maxUses: parsedMaxUses,
      expiresInDays: parsedExpiresInDays && parsedExpiresInDays > 0 ? parsedExpiresInDays : null,
      note: note.trim() || undefined,
    });
  };

  const copyInviteLink = async (code: string) => {
    const signupUrl = `${NEXT_PUBLIC_WEBAPP_URL()}/signup?code=${encodeURIComponent(code)}`;
    await navigator.clipboard?.writeText(signupUrl);
    toast({
      title: _(msg`Copied`),
      description: signupUrl,
    });
  };

  const getStatus = (item: { revokedAt: Date | null; expiresAt: Date | null; usedCount: number; maxUses: number }) => {
    if (item.revokedAt) {
      return { label: 'Revoked', className: 'bg-destructive/15 text-destructive' };
    }
    if (item.expiresAt && new Date(item.expiresAt) <= new Date()) {
      return { label: 'Expired', className: 'bg-amber-500/15 text-amber-600 dark:text-amber-400' };
    }
    if (item.usedCount >= item.maxUses) {
      return { label: 'Used Up', className: 'bg-muted text-muted-foreground' };
    }
    return { label: 'Active', className: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400' };
  };

  const inviteCodes = data?.inviteCodes ?? [];

  return (
    <div>
      <SettingsHeader
        title={_(msg`Signup Invite Codes`)}
        subtitle={_(msg`Generate and manage invitation codes required for new account registration.`)}
      />

      <form
        onSubmit={handleCreate}
        className="mt-6 rounded-lg border border-border bg-card p-5"
      >
        <h2 className="font-medium text-base">
          <Trans>Create Invite Code</Trans>
        </h2>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="mb-1.5 block font-medium text-muted-foreground text-xs">
              <Trans>Custom Code (optional)</Trans>
            </label>
            <Input
              placeholder="Auto-generated (NEXT-...)"
              value={customCode}
              onChange={(e) => setCustomCode(e.target.value)}
            />
          </div>

          <div>
            <label className="mb-1.5 block font-medium text-muted-foreground text-xs">
              <Trans>Max Uses</Trans>
            </label>
            <Input
              type="number"
              min={1}
              max={10000}
              value={maxUses}
              onChange={(e) => setMaxUses(e.target.value)}
            />
          </div>

          <div>
            <label className="mb-1.5 block font-medium text-muted-foreground text-xs">
              <Trans>Expires in Days (optional)</Trans>
            </label>
            <Input
              type="number"
              min={1}
              placeholder="Never"
              value={expiresInDays}
              onChange={(e) => setExpiresInDays(e.target.value)}
            />
          </div>

          <div>
            <label className="mb-1.5 block font-medium text-muted-foreground text-xs">
              <Trans>Note (optional)</Trans>
            </label>
            <Input
              placeholder="e.g. For Sales Team"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>
        </div>

        <div className="mt-4 flex justify-end">
          <Button type="submit" disabled={isCreating}>
            <Plus className="mr-2 h-4 w-4" />
            <Trans>Generate & Copy Link</Trans>
          </Button>
        </div>
      </form>

      <div className="mt-6 overflow-x-auto rounded-lg border border-border">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-muted/40 text-muted-foreground text-xs uppercase">
            <tr>
              <th className="px-4 py-3">Code</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Uses</th>
              <th className="px-4 py-3">Note</th>
              <th className="px-4 py-3">Expires</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {isLoading && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-muted-foreground">
                  <Trans>Loading...</Trans>
                </td>
              </tr>
            )}

            {!isLoading && inviteCodes.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-muted-foreground">
                  <Trans>No invite codes yet. Create one above to allow someone to register.</Trans>
                </td>
              </tr>
            )}

            {inviteCodes.map((item) => {
              const status = getStatus(item);
              const isActive = status.label === 'Active';

              return (
                <tr key={item.id} className="hover:bg-muted/20">
                  <td className="px-4 py-3 font-mono font-medium">{item.code}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 font-medium text-xs ${status.className}`}>
                      {status.label}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {item.usedCount} / {item.maxUses}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{item.note || '—'}</td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {item.expiresAt ? new Date(item.expiresAt).toLocaleDateString() : 'Never'}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-1">
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        title="Copy signup link"
                        onClick={() => copyInviteLink(item.code)}
                      >
                        <Copy className="h-4 w-4" />
                      </Button>

                      {isActive && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          title="Revoke"
                          onClick={() => revokeInviteCode({ id: item.id })}
                        >
                          <Ban className="h-4 w-4 text-amber-600" />
                        </Button>
                      )}

                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        title="Delete"
                        onClick={() => deleteInviteCode({ id: item.id })}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
