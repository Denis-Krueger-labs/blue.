import type { ReactNode } from 'react';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

type PageShellProps = {
  children: ReactNode;
};

export function PageShell({ children }: PageShellProps) {
  return (
    <div className="page-shell">
      <Navbar />
      {children}
      <Footer />
    </div>
  );
}