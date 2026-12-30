import { ReactNode } from 'react';
import { Copyright } from '@gitroom/frontend/components/afintrix/public.frame';
import { PreviewWrapper } from '@gitroom/frontend/components/preview/preview.wrapper';

export default async function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="afx-preview bg-newBgColor min-h-screen text-newTextColor">
      <PreviewWrapper>{children}</PreviewWrapper>
      <Copyright />
    </div>
  );
}
