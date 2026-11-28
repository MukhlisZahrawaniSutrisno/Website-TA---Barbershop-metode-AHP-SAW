import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Barber Pilihan | Rekomendasi Barbershop',
  description: 'Temukan barbershop pilihan di Surabaya dan Sidoarjo dengan metode AHP dan SAW.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}
