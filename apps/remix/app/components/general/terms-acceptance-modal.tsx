import { useSession } from '@documenso/lib/client-only/providers/session';
import {
  CURRENT_TERMS_VERSION,
  NEXT_PUBLIC_PRIVACY_POLICY_URL,
  NEXT_PUBLIC_TERMS_OF_SERVICE_URL,
} from '@documenso/lib/constants/app';
import { trpc } from '@documenso/trpc/react';
import { Button } from '@documenso/ui/primitives/button';
import { Checkbox } from '@documenso/ui/primitives/checkbox';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@documenso/ui/primitives/dialog';
import { useToast } from '@documenso/ui/primitives/use-toast';
import { useState } from 'react';
import { Link } from 'react-router';

export const TermsAcceptanceModal = () => {
  const { user, refreshSession } = useSession();
  const { toast } = useToast();

  const [checked, setChecked] = useState(false);

  const needsAcceptance = user.acceptedTermsVersion !== CURRENT_TERMS_VERSION;

  const { mutateAsync: acceptTerms, isPending } = trpc.profile.acceptTerms.useMutation({
    onSuccess: async () => {
      await refreshSession();
    },
    onError: () => {
      toast({
        title: 'Unable to save acceptance',
        description: 'Please try again.',
        variant: 'destructive',
      });
    },
  });

  if (!needsAcceptance) {
    return null;
  }

  return (
    <Dialog open={true} onOpenChange={() => {}}>
      <DialogContent
        hideClose
        onPointerDownOutside={(e) => e.preventDefault()}
        onEscapeKeyDown={(e) => e.preventDefault()}
        className="max-w-lg"
      >
        <DialogHeader>
          <DialogTitle>Review &amp; Accept Terms of Service and Privacy Policy</DialogTitle>
          <DialogDescription>
            Before continuing to use NEXT Sign, please review and confirm the following terms (Version{' '}
            {CURRENT_TERMS_VERSION}).
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3 rounded-lg border border-border bg-muted/40 p-4 text-muted-foreground text-xs leading-relaxed">
          <ul className="list-disc space-y-1.5 pl-4">
            <li>
              <strong className="text-foreground">Free Service (&ldquo;AS IS&rdquo;):</strong> NEXT Sign is provided
              free of charge without warranties of uninterrupted availability or permanent storage.
            </li>
            <li>
              <strong className="text-foreground">No 100% Security Guarantee:</strong> We cannot guarantee 100% system
              or data security. Do not upload highly confidential documents if you cannot accept this risk.
            </li>
            <li>
              <strong className="text-foreground">Zero Liability ($0 CAD):</strong> NEXT INC. is not liable and will not
              compensate you for any loss, data breach, or dispute arising from use of the Service.
            </li>
            <li>
              <strong className="text-foreground">Self-Backup &amp; Quotas:</strong> Please download and archive your
              signed PDFs. Standard accounts include up to 10 active templates and 100 documents/month.
            </li>
          </ul>
        </div>

        <label className="flex cursor-pointer items-start gap-x-3 pt-1 text-sm">
          <Checkbox checked={checked} onCheckedChange={(value) => setChecked(value === true)} className="mt-0.5" />
          <span className="text-foreground leading-snug">
            I have read and agree to the{' '}
            <Link
              to={NEXT_PUBLIC_TERMS_OF_SERVICE_URL()}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-documenso-700 underline hover:opacity-80"
            >
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link
              to={NEXT_PUBLIC_PRIVACY_POLICY_URL()}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-documenso-700 underline hover:opacity-80"
            >
              Privacy Policy
            </Link>
            .
          </span>
        </label>

        <DialogFooter>
          <Button
            type="button"
            className="w-full sm:w-auto"
            disabled={!checked || isPending}
            loading={isPending}
            onClick={async () => {
              await acceptTerms();
            }}
          >
            Accept &amp; Continue
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
