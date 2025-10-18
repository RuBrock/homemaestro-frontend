import clsx from 'clsx';
import { InputHTMLAttributes, forwardRef } from 'react';

type Props = {
    label?: string;
    error?: string;
}

const baseStyles = 'w-full px-4 py-2.5 border rounded-lg transition-colors duration-200 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent disabled:bg-gray-100 dark:disabled:bg-gray-800 disabled:cursor-not-allowed [color-scheme:light] dark:[color-scheme:dark]';

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement> & Props>(
  ({ label, error, className = '', ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={clsx(baseStyles, className, error ? 'border-red-500' : 'border-gray-300 dark:border-gray-600')}
          {...props}
        />
        {error && (
          <p className="mt-1 text-sm text-red-500">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';