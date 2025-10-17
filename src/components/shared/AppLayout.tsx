import type { ReactNode } from 'react';
import Header from './Header';
import BottomNav from './BottomNav';
import WritePostButton from './WritePostButton';

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-dvh flex-col bg-background">
      <Header />
      <main className="flex-1 overflow-y-auto">
        <div className="container mx-auto max-w-2xl px-4 pt-4 pb-28 md:pb-4">{children}</div>
      </main>
      <WritePostButton />
      <BottomNav />
    </div>
  );
}
