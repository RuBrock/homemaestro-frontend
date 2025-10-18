import clsx from 'clsx';
import { ReactNode } from 'react';

type Props = {
    children: ReactNode;
    className?: string;
    onClick?: () => void;
    hover?: boolean;
}

const baseStyles = 'bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 transition-all duration-200';

export function Card({ children, className = '', onClick, hover = false }: Props) {
  const hoverStyles = hover ? 'hover:shadow-lg hover:-translate-y-0.5 cursor-pointer' : '';

  return (
    <div
      className={clsx(baseStyles, hoverStyles, className)}
      onClick={onClick}
    >
      {children}
    </div>
  );
}