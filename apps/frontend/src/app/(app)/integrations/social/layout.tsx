import { ReactNode } from 'react';
import { PublicFrame } from '@gitroom/frontend/components/afintrix/public.frame';

export const metadata = { title: 'Connect Channel - Afintrix' };

export default async function IntegrationLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <PublicFrame>{children}</PublicFrame>
  );
}
