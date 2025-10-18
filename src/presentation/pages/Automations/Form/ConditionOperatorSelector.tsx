import clsx from 'clsx';
import { Button } from '../../../components';

type Props = {
  value: 'AND' | 'OR';
  onClick: (value: 'AND' | 'OR') => void;
};

export function ConditionOperatorSelector({ value, onClick }: Props) {
  return (
    <div className="flex items-center justify-center my-3">
      <div className="flex border border-gray-300 dark:border-gray-600 rounded-lg overflow-hidden shadow-sm">
        <Button
          type="button"
          variant={value === 'AND' ? 'primary' : 'ghost'}
          className={clsx('px-4 py-1.5 text-sm font-medium',
            value === 'AND'
              ? 'bg-orange-500 text-white hover:bg-orange-600'
              : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600'
          )}
          onClick={() => onClick('AND')}
        >
          AND
        </Button>

        <Button
          type="button"
          variant={value === 'OR' ? 'primary' : 'ghost'}
          className={clsx('px-4 py-1.5 text-sm font-medium border-l border-gray-300 dark:border-gray-600',
            value === 'OR'
              ? 'bg-orange-500 text-white hover:bg-orange-600'
              : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600'
          )}
          onClick={() => onClick('OR')}
        >
          OR
        </Button>
      </div>
    </div>
  );
}
