import clsx from 'clsx';
import { forwardRef, SelectHTMLAttributes } from 'react';

type Option = { value: string; label: string };

type Props = {
    label?: string;
    error?: string;
    options: Option[];
    placeholder?: string;
}

const baseStyles = 'w-full pl-4 pr-10 py-2.5 border rounded-lg transition-colors duration-200 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent disabled:bg-gray-100 dark:disabled:bg-gray-800 disabled:cursor-not-allowed appearance-none bg-no-repeat bg-[length:1.25rem] bg-[right_0.5rem_center] bg-select-arrow-light dark:bg-select-arrow-dark';

export const Select = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement> & Props>(
  ({ label, error, options, placeholder, className = '', ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
            {label}
          </label>
        )}
        <select
          ref={ref}
          className={clsx(
            baseStyles,
            error ? 'border-red-500' : 'border-gray-300 dark:border-gray-600',
            className
          )}
          aria-invalid={!!error}
          {...props}
        >
          {placeholder && (
            <option value="" disabled selected hidden>
              {placeholder}
            </option>
          )}
          
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        {error && (
          <p className="mt-1 text-sm text-red-500">{error}</p>
        )}
      </div>
    );
  }
);

Select.displayName = 'Select';