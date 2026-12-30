import { ReactNode } from 'react';
import { PublicFrame } from '@gitroom/frontend/components/afintrix/public.frame';

export default function Layout({ children }: { children: ReactNode }) {
  return <PublicFrame>{children}</PublicFrame>;
}
