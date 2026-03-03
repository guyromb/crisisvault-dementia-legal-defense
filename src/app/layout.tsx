import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'CrisisVault: Dementia Legal Defense', description: 'Emergency document organizer that creates legally defensible mental capacity timelines for families facing sudden legal ' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><head /><body className="bg-slate-950 text-slate-50 antialiased">{children}</body></html>);
}
