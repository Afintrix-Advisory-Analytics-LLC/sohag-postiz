import { notFound } from 'next/navigation';

export const metadata = { title: 'Page Not Found - Afintrix' };

export default function MissingPage() {
  notFound();
}
