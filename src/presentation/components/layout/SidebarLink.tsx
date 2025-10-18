import { Link } from 'react-router-dom';
import clsx from 'clsx';
import { LucideIcon } from 'lucide-react';

type Props = {
  item: { name: string; path: string; icon: LucideIcon };
  active?: boolean;
  onClick?: () => void;
  className?: string;
}

export function SidebarLink({ item, active, onClick, className = '' }: Props) {
  const Icon = item.icon;

  return (
    <Link
      to={item.path}
      onClick={onClick}
      className={clsx(
        'flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200',
        active
          ? 'bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400'
          : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700',
        className
      )}
    >
      <Icon size={20} />
      <span className="font-medium">{item.name}</span>
    </Link>
  );
}
