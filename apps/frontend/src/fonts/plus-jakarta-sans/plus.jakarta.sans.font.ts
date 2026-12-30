import localFont from 'next/font/local';

export const jakartaSans = localFont({
  src: [
    { path: './Poppins-400.woff2', weight: '400', style: 'normal' },
    { path: './Poppins-500.woff2', weight: '500', style: 'normal' },
    { path: './Poppins-600.woff2', weight: '600', style: 'normal' },
    { path: './Poppins-700.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--afx-poppins',
});

export const montserrat = localFont({
  src: [
    { path: './Montserrat-500.woff2', weight: '500', style: 'normal' },
    { path: './Montserrat-600.woff2', weight: '600', style: 'normal' },
    { path: './Montserrat-700.woff2', weight: '700', style: 'normal' },
    { path: './Montserrat-800.woff2', weight: '800', style: 'normal' },
  ],
  variable: '--afx-montserrat',
});
