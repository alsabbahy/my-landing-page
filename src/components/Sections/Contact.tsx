import {ClipboardDocumentIcon} from '@heroicons/react/24/outline';
import {FC, memo} from 'react';

import {CALENDLY_URL, EMAIL, RESUME_URL, SectionId, socialLinks} from '../../data/data';
import {useSite} from '../SiteState';

const Contact: FC = memo(() => {
  const {copyEmail} = useSite();
  return (
    <section className="border-t border-line bg-panel/60" id={SectionId.Contact}>
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="font-mono text-2xl font-bold [font-stretch:112.5%] sm:text-3xl">Get in touch</h2>
        <p className="mt-3 max-w-[62ch] text-ink/80">
          Email is the fastest way to reach me. I work fully remote on Cairo time (UTC+2/+3) with flexible overlap.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            className="break-all font-mono text-[clamp(1.25rem,4vw,2.5rem)] font-bold text-amber underline decoration-line decoration-2 underline-offset-8 transition-colors [font-stretch:112.5%] hover:decoration-amber"
            href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
          <button
            className="flex items-center gap-1.5 rounded-md border border-line px-3 py-2 text-sm text-muted transition-colors hover:border-muted hover:text-ink"
            onClick={copyEmail}
            type="button">
            <ClipboardDocumentIcon aria-hidden className="h-4 w-4" />
            Copy
          </button>
        </div>

        <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm">
          {socialLinks.map(({label, Icon, href}) => (
            <li key={label}>
              <a
                className="flex items-center gap-2 text-ink/85 transition-colors hover:text-amber"
                href={href}
                rel="noreferrer"
                target="_blank">
                <Icon aria-hidden className="h-4 w-4" />
                {label}
              </a>
            </li>
          ))}
          <li>
            <a
              className="text-ink/85 transition-colors hover:text-amber"
              href={CALENDLY_URL}
              rel="noreferrer"
              target="_blank">
              Book a 30-minute call
            </a>
          </li>
          <li>
            <a className="text-ink/85 transition-colors hover:text-amber" download href={RESUME_URL}>
              Download CV (PDF)
            </a>
          </li>
        </ul>

        <p className="mt-16 text-xs text-muted">© {new Date().getFullYear()} Ahmed Alsabbahy</p>
      </div>
    </section>
  );
});

Contact.displayName = 'Contact';
export default Contact;
