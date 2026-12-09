import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Boeing World Tour | Dublin to the World', description: 'A Boeing-only flight around the world from Dublin, raising €5,000 for a flight simulation PC.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }