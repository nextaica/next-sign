import { CURRENT_TERMS_VERSION, getNextIncBrandingUrl, SUPPORT_EMAIL } from '@documenso/lib/constants/app';
import { msg } from '@lingui/core/macro';
import { Link } from 'react-router';

import { appMetaTags } from '~/utils/meta';

export function meta() {
  return appMetaTags(msg`Privacy Policy`);
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-3xl px-6 py-12 md:py-16">
        <div className="mb-8 flex items-center justify-between border-border border-b pb-6">
          <div>
            <p className="font-medium text-muted-foreground text-xs uppercase tracking-wider">NEXT Sign</p>
            <h1 className="mt-1 font-semibold text-3xl tracking-tight">Privacy Policy</h1>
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
            <h2 className="font-semibold text-base text-foreground">Security Notice</h2>
            <p className="mt-2 text-muted-foreground">
              NEXT Sign is a <strong>free service</strong>. While we take reasonable safeguards to protect stored
              information, <strong>we cannot guarantee 100% security</strong> against unauthorized access, breaches, or
              data loss, and <strong>NEXT INC. is not liable and will not compensate you</strong> for any security
              incident or loss of data.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-semibold text-foreground text-lg">1. Information We Collect</h2>
            <p>To operate NEXT Sign, we collect only the information necessary to provide electronic signing:</p>
            <ul className="list-disc space-y-1 pl-6">
              <li>
                <strong>Account Information:</strong> Name, email address, hashed password, signature image, and
                organization/team details.
              </li>
              <li>
                <strong>Document &amp; Signing Data:</strong> Uploaded PDF files, templates, recipient names and emails,
                signing status, and audit trail metadata (timestamps, IP addresses, and user-agent strings).
              </li>
              <li>
                <strong>Usage &amp; Technical Logs:</strong> Operational logs and monthly usage counters (active
                template count and monthly document count).
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-semibold text-foreground text-lg">2. How We Use Information</h2>
            <p>We use your information strictly to:</p>
            <ul className="list-disc space-y-1 pl-6">
              <li>Provide, maintain, and operate the NEXT Sign platform;</li>
              <li>Send signing invitations, notifications, and completed document emails;</li>
              <li>Generate signing audit logs and enforce free-tier usage quotas.</li>
            </ul>
            <p>
              We <strong>do not sell</strong> your personal information or uploaded documents to third parties.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-semibold text-foreground text-lg">3. Third-Party Infrastructure</h2>
            <p>
              To run the Service, data may be processed or stored using third-party infrastructure providers (such as
              cloud hosting, database, object storage, and transactional email services). These providers process data
              only as required to deliver the Service.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-semibold text-foreground text-lg">
              4. Security Disclaimer (No 100% Security Guarantee)
            </h2>
            <p>
              We implement reasonable administrative and technical safeguards to protect stored information. However,{' '}
              <strong>we cannot guarantee 100% security</strong> against hacking, unauthorized access, service outages,
              or data loss. By using this free Service, you acknowledge these risks and agree that{' '}
              <strong>NEXT INC. is not liable and will not compensate you</strong> for any security incident, data
              breach, or data loss.
            </p>
            <p className="font-medium text-foreground">
              Please do not upload highly sensitive or confidential documents if you cannot accept this risk.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-semibold text-foreground text-lg">5. Data Retention &amp; User Responsibility</h2>
            <p>
              We may retain account and document data while your account is active, or delete inactive or expired data
              at our discretion to manage free-tier storage. Because we do not guarantee permanent storage,{' '}
              <strong>please download and store your own copies of all important signed documents</strong>.
            </p>
            <p>
              You may request deletion of your account and associated data by contacting{' '}
              <a href={`mailto:${SUPPORT_EMAIL}`} className="text-documenso-700 underline hover:opacity-80">
                {SUPPORT_EMAIL}
              </a>
              .
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-semibold text-foreground text-lg">6. Updates to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. When material changes occur, you may be asked to
              review and accept the updated policy before continuing to use the Service.
            </p>
          </section>
        </div>

        <footer className="mt-12 flex flex-wrap items-center justify-between gap-4 border-border border-t pt-6 text-muted-foreground text-xs">
          <div className="flex items-center gap-x-4">
            <Link to="/terms" className="hover:text-foreground">
              Terms of Service
            </Link>
            <Link to="/privacy" className="font-medium text-foreground">
              Privacy Policy
            </Link>
          </div>

          <a
            href={getNextIncBrandingUrl('privacy_footer')}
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
