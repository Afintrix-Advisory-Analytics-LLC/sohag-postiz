import React from 'react';
import { Copyright } from '@gitroom/frontend/components/afintrix/public.frame';

export const metadata = { title: 'Add Channel - Afintrix' };
import { MobileIntegration } from '@gitroom/frontend/components/new-layout/mobile.integration';

export default async function Page() {
  return (
    <>
      <MobileIntegration />
      <Copyright />
    </>
  );
}
