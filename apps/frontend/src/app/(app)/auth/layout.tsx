export const dynamic = 'force-dynamic';
import { ReactNode } from 'react';
import loadDynamic from 'next/dynamic';
import { MantineWrapper } from '@gitroom/react/helpers/mantine.wrapper';
import { Toaster } from '@gitroom/react/toaster/toaster';
const ReturnUrlComponent = loadDynamic(() => import('./return.url.component'));

const CAPABILITIES = [
  'Management of multiple connected social media accounts',
  'Editorial calendar with day, week, and month views',
  'Post drafts and channel-specific customization',
  'Scheduled posting and automated publishing',
  'Image and video library for reusable content',
  'Post previews and duplication',
  'Team member management and user roles',
  'Performance analytics for supported channels',
];

const POLICIES = [
  ['Privacy Policy And Data Use Disclaimer', 'privacy-policy-and-data-use-disclaimer'],
  ['Terms of Service', 'terms-of-service-policy'],
  ['Cookies and Tracking Technologies', 'cookies-and-tracking-technologies-policy'],
  ['Accessibility Statement', 'accessibility-statement-policy'],
];

export default async function AuthLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <MantineWrapper>
      <Toaster />
      <ReturnUrlComponent />
      <div className="afx-a">
        <aside className="afx-a-brand">
          <div className="afx-a-pitch">
            <p className="afx-a-tagline">
              Financial Oversight, Governance, and Business Advisory Support
            </p>
            <div className="afx-a-app">
              <h2>Social Media Management and Publishing</h2>
              <p>
                Coordinate your organization&apos;s digital communications and
                public-facing content.
              </p>
              <ul className="afx-a-caps">
                {CAPABILITIES.map((capability) => (
                  <li key={capability}>{capability}</li>
                ))}
              </ul>
            </div>
          </div>
        </aside>
        <main className="afx-a-main">
          <div className="afx-a-col">
            <img
              className="afx-a-logo"
              src="/afintrix/logo-full.png"
              alt="Afintrix"
            />
            {children}
            <footer className="afx-a-foot">
              <p>
                Copyright &copy; 2026 Afintrix Advisory Analytics &middot;
                Powered by Afintrix
              </p>
              <nav aria-label="Policies">
                {POLICIES.map(([label, page]) => (
                  <a
                    key={page}
                    href={`https://afintrix.com/${page}/`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {label}
                  </a>
                ))}
              </nav>
            </footer>
          </div>
        </main>
      </div>
    </MantineWrapper>
  );
}
