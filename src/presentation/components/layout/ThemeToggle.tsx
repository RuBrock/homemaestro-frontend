import { Moon, Sun } from 'lucide-react';

type Props = {
  theme: string;
  onToggle: () => void;
}

export function ThemeToggle({ theme, onToggle }: Props) {
  const Icon = theme === 'light' ? Moon : Sun;
  return (
    <button
      onClick={onToggle}
      className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
      aria-label="Toggle theme"
    >
      <Icon size={20} className="text-gray-700 dark:text-gray-300" />
    </button>
  );
}
