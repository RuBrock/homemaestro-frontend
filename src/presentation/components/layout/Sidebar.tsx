import { useLocation } from 'react-router-dom';
import { Home, User, LogOut, X } from 'lucide-react';
import { NAVIGATION_ITEMS } from '../../utils/constants';
import { SidebarLink } from './SidebarLink';
import clsx from 'clsx';

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onSignOut: () => void;
}

export function Sidebar({ isOpen, onClose, onSignOut }: Props) {
  const location = useLocation();

  return (
    <aside
      className={clsx(
        'fixed top-0 left-0 h-full bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 w-64 z-30 transition-transform duration-300',
        isOpen ? 'translate-x-0' : '-translate-x-full',
        'lg:translate-x-0'
      )}
    >
      <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-orange-500 p-2 rounded-xl">
            <Home size={24} className="text-white" />
          </div>
          <span className="text-xl font-bold text-gray-900 dark:text-white">
            HomeMaestro
          </span>
        </div>
        <button onClick={onClose} className="lg:hidden">
          <X size={24} className="text-gray-500 dark:text-gray-400" />
        </button>
      </div>

      <nav className="p-4 space-y-1">
        {NAVIGATION_ITEMS.map((item) => (
          <SidebarLink
            key={item.path}
            item={item}
            active={location.pathname === item.path}
            onClick={onClose}
          />
        ))}
      </nav>

      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 dark:border-gray-700">
        <SidebarLink
          item={{ name: 'Profile', path: '/profile', icon: User }}
          active={location.pathname === '/profile'}
          onClick={onClose}
          className="mb-2"
        />
        <button
          onClick={onSignOut}
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-200 w-full"
        >
          <LogOut size={20} />
          <span className="font-medium">Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
