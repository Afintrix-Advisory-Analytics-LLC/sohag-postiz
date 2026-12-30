import { PublicFrame } from '@gitroom/frontend/components/afintrix/public.frame';

export const metadata = { title: 'Page Not Found - Afintrix' };

export default function NotFound() {
  return (
    <PublicFrame>
      <div className="afx-pub-card">
        <h1>Page Not Found</h1>
        <p>The page you are looking for does not exist or has been moved.</p>
        <a href="/" className="afx-pub-btn">
          Go to the calendar
        </a>
      </div>
    </PublicFrame>
  );
}
