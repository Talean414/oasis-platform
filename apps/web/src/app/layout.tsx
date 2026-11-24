import type { Metadata } from 'next';
import './styles.css';

export const metadata: Metadata = { title: 'Oasis | Find your everyday', description: 'Discover considered essentials at Oasis.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
