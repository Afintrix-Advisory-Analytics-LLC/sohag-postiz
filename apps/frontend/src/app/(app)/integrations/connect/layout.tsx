import { Metadata } from 'next';
import { ReactNode } from 'react';
import { PublicFrame } from '@gitroom/frontend/components/afintrix/public.frame';

export const metadata: Metadata = {
  title: 'Connect Channel - Afintrix',
};

export default async function ConnectLinkLayout({
  children,
}: {
  children: ReactNode;
}) {
  // w-full: the page can be taller than a small window, and w-screen then adds
  // a horizontal scrollbar next to the vertical one
  return (
    <PublicFrame>{children}</PublicFrame>
  );
}
