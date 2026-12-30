import { Metadata } from 'next';
import { ReactNode } from 'react';
import { PublicFrame } from '@gitroom/frontend/components/afintrix/public.frame';

export const metadata: Metadata = {
  title: 'Authorize Application - Afintrix',
};

export default async function OAuthLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <PublicFrame>{children}</PublicFrame>
  );
}
