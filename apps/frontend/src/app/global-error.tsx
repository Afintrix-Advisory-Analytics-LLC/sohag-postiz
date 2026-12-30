'use client';
import * as Sentry from '@sentry/nextjs';
import { useEffect } from 'react';

export default function GlobalError({
  error,
}: {
  error: Error & { digest?: string };
}) {
  useEffect(() => {
    // The variables context is not mounted here (this replaces the root
    // layout), so don't gate on its DSN. Without a client this is a no-op, and
    // beforeSend already opens the report dialog for captured exceptions
    Sentry.captureException(error);
  }, [error]);
  return (
    <html>
      <body
        style={{
          margin: 0,
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 16,
          textAlign: 'center',
          background: '#F6F7FB',
          color: '#393A56',
          fontFamily: 'Poppins, system-ui, sans-serif',
        }}
      >
        <title>Error - Afintrix</title>
        <img src="/afintrix/logo-full.png" width={150} alt="Afintrix" />
        <h1 style={{ margin: 0, fontSize: 28, fontWeight: 600, color: '#121CA4' }}>
          Something Went Wrong
        </h1>
        <p style={{ margin: 0 }}>Please refresh the page. If this keeps happening, contact support@afintrix.com.</p>
        <p style={{ margin: '24px 0 0', fontSize: 12, color: '#70788F' }}>
          Copyright &copy; 2026 Afintrix Advisory Analytics &middot; Powered by Afintrix
        </p>
      </body>
    </html>
  );
}
