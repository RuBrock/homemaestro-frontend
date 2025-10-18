import { useState, ReactNode } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../hooks/useTheme';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import clsx from 'clsx';

type Props = {
  children: ReactNode;
}

export function Layout({ children }: Props) {
  const { user, signOut } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div
        className={clsx(
          'fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden transition-opacity',
          isSidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        )}
        onClick={() => setIsSidebarOpen(false)}
      />

      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        onSignOut={signOut}
      />

      <div className="lg:ml-64">
        <Header
          user={user}
          theme={theme} 
          onToggleTheme={toggleTheme}
          onOpenSidebar={() => setIsSidebarOpen(true)}
        />

        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}
