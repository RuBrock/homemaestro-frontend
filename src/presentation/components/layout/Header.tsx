import { Menu } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { UserAvatar } from './UserAvatar';
import { User } from '../../../core/entities';

type Props = {
  user: Partial<User> | null;
  theme: string;
  onToggleTheme: () => void;
  onOpenSidebar: () => void;
}

export function Header({
  user,
  theme,
  onToggleTheme,
  onOpenSidebar,
}: Props) {
  return (
    <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-10">
      <div className="px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={onOpenSidebar}
            className="lg:hidden p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
          >
            <Menu size={24} className="text-gray-700 dark:text-gray-300" />
          </button>
          <div>
            <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
              Hi {user?.full_name}! Welcome Home
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {user?.email}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <UserAvatar name={user?.full_name} />
        </div>
      </div>
    </header>
  );
}
