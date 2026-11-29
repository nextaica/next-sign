import { CURRENT_TERMS_VERSION, getNextIncBrandingUrl, SUPPORT_EMAIL } from '@documenso/lib/constants/app';
import { msg } from '@lingui/core/macro';
import { Link } from 'react-router';

import { appMetaTags } from '~/utils/meta';

export function meta() {
  return appMetaTags(msg`Terms of Service`);
}

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-3xl px-6 py-12 md:py-16">
        <div className="mb-8 flex items-center justify-between border-border border-b pb-6">
          <div>
            <p className="font-medium text-muted-foreground text-xs uppercase tracking-wider">NEXT Sign</p>
            <h1 className="mt-1 font-semibold text-3xl tracking-tight">Terms of Service</h1>
            <p className="mt-2 text-muted-foreground text-sm">
              Version {CURRENT_TERMS_VERSION} &middot; Operator: NEXT INC. (Ontario, Canada)
            </p>
          </div>

          <Link to="/" className="text-documenso-700 text-sm hover:underline">
            &larr; Back to app
          </Link>
        </div>

        <div className="space-y-8 text-foreground/90 text-sm leading-relaxed">
          <section className="rounded-lg border border-amber-500/40 bg-amber-50/60 p-4 dark:bg-amber-950/30">
            <h2 className="font-semibold text-base text-foreground">Important Notice — Free Service Disclaimer</h2>
            <p className="mt-2 text-muted-foreground">
              NEXT Sign is provided completely <strong>free of charge</strong> on an{' '}
              <strong>&ldquo;AS IS&rdquo;</strong> and <strong>&ldquo;AS AVAILABLE&rdquo;</strong> basis. We{' '}
              <strong>cannot guarantee 100% security</strong> of the system or stored documents, and{' '}
              <strong>NEXT INC. will not compensate you for any loss</strong> arising from your use of the Service
              (total liability: $0 CAD).
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-semibold text-foreground text-lg">1. Acceptance of Terms</h2>
            <p>
              By creating an account, accessing, or using NEXT Sign (the &ldquo;Service&rdquo;), you confirm that you
              have read, understood, and agreed to be bound by these Terms of Service and our{' '}
              <Link to="/privacy" className="text-documenso-700 underline hover:opacity-80">
                Privacy Policy
              </Link>
              . If you do not agree, you must not use the Service.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-semibold text-foreground text-lg">2. Free Service Provided &ldquo;AS IS&rdquo;</h2>
            <p>
              NEXT Sign is provided to you completely free of charge as a courtesy electronic signing tool. The Service
              is provided strictly on an &ldquo;AS IS&rdquo; and &ldquo;AS AVAILABLE&rdquo; basis, without warranties of
              any kind, whether express, implied, or statutory, including implied warranties of merchantability, fitness
              for a particular purpose, reliability, availability, or non-infringement.
            </p>
            <p>
              We do not guarantee that the Service will be uninterrupted, error-free, always available, or permanently
              maintained. We reserve the right to modify, suspend, or discontinue the Service (in whole or in part) at
              any time without prior notice or liability.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-semibold text-foreground text-lg">3. No Guarantee of 100% Security</h2>
            <p>
              While we take reasonable technical measures to operate the Service,{' '}
              <strong>we cannot and do not guarantee 100% security</strong> of the system, its servers, email delivery,
              or stored documents. No method of electronic transmission or storage is completely secure. You acknowledge
              and accept the inherent risks of unauthorized access, cyberattacks, data breaches, technical failures, or
              accidental data loss, and you use the Service <strong>entirely at your own risk</strong>.
            </p>
            <p className="font-medium text-foreground">
              Do not upload highly confidential, regulated, or mission-critical documents if you are not willing to
              accept these security risks.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-semibold text-foreground text-lg">
              4. Limitation of Liability — No Compensation for Losses
            </h2>
            <p>
              To the maximum extent permitted by applicable law, NEXT INC., its directors, officers, employees,
              affiliates, and partners shall <strong>NOT</strong> be liable for any damages or losses
              whatsoever&mdash;including direct, indirect, incidental, special, consequential, or punitive damages, loss
              of profits, loss of revenue, loss of data, business interruption, unauthorized disclosure of documents, or
              disputes over contract enforceability&mdash;arising out of or related to your use of (or inability to use)
              the Service.
            </p>
            <p>
              Because this Service is provided free of charge,{' '}
              <strong>our total aggregate liability to you for any claim shall be zero ($0 CAD)</strong>, and we will
              not provide any financial compensation, reimbursement, or indemnification for any loss.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-semibold text-foreground text-lg">5. Usage Quotas &amp; Fair Use</h2>
            <p>Unless otherwise agreed in writing, each standard user account is subject to free usage limits of:</p>
            <ul className="list-disc space-y-1 pl-6">
              <li>Up to 10 active templates per account; and</li>
              <li>
                Up to 100 documents created per calendar month (UTC), including documents created from direct links.
              </li>
            </ul>
            <p>
              You agree not to use the Service for unlawful purposes, spam, mass unsolicited emails, malware
              distribution, or any activity that abuses system resources or harms our email/domain reputation. We may
              adjust quotas, restrict access, or suspend/terminate any account at our sole discretion without notice.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-semibold text-foreground text-lg">6. User Responsibility &amp; Document Backup</h2>
            <ul className="list-disc space-y-1 pl-6">
              <li>
                <strong>Tool Provider Only:</strong> NEXT INC. is solely a technical tool provider and is not a party to
                any document signed through the Service. We do not verify the identity of signers or the legal validity
                or enforceability of your agreements in any jurisdiction.
              </li>
              <li>
                <strong>Self-Archiving Required:</strong> NEXT Sign is not a permanent document archive. You are solely
                responsible for downloading and securely backing up all signed PDFs and audit logs immediately upon
                completion.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-semibold text-foreground text-lg">7. Changes &amp; Governing Law</h2>
            <p>
              We may update these Terms from time to time. Continued use of the Service requires acceptance of the
              updated Terms. These Terms are governed by the laws of Ontario, Canada, without regard to conflict-of-law
              principles.
            </p>
            <p>
              For questions, contact:{' '}
              <a href={`mailto:${SUPPORT_EMAIL}`} className="text-documenso-700 underline hover:opacity-80">
                {SUPPORT_EMAIL}
              </a>
            </p>
          </section>
        </div>

        <footer className="mt-12 flex flex-wrap items-center justify-between gap-4 border-border border-t pt-6 text-muted-foreground text-xs">
          <div className="flex items-center gap-x-4">
            <Link to="/terms" className="font-medium text-foreground">
              Terms of Service
            </Link>
            <Link to="/privacy" className="hover:text-foreground">
              Privacy Policy
            </Link>
          </div>

          <a
            href={getNextIncBrandingUrl('terms_footer')}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            Build the future with <span className="font-semibold text-blue-600 dark:text-blue-400">NEXT INC.</span>{' '}
            &rarr;
          </a>
        </footer>
      </div>
    </div>
  );
}
