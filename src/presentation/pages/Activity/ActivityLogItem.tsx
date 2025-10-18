import clsx from 'clsx';
import { Zap, Power, Radio } from 'lucide-react';
import { formatTimestamp } from '../../utils/helpers';
import { ActivityLog } from '../../../core/entities';

type Props = {
  log: ActivityLog;
};

const makeType = (color: string, icon: React.ElementType) => ({
  icon,
  bg: `bg-${color}-100 text-${color}-700`,
  iconColor: `bg-${color}-100 text-${color}-600`,
  color: `bg-${color}-100 text-${color}-700`,
});

const typeConfig = {
  automation: makeType('orange', Zap),
  device: makeType('green', Power),
  sensor: makeType('blue', Radio),
}

export function ActivityLogItem({ log }: Props) {
  const type = typeConfig[log.type];
  const Icon = type.icon;

  return (
    <div className="p-5 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
      <div className="flex items-start gap-4">
        <div className={clsx('p-2 rounded-lg', type.iconColor)}>
          <Icon size={20} />
        </div>
        <div className="flex-1">
          <div className="flex items-start justify-between mb-1">
            <h4 className="font-semibold text-gray-900 dark:text-white">{log.title}</h4>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {formatTimestamp(log.timestamp)}
            </span>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400">{log.description}</p>
          <div className="flex items-center gap-2 mt-2">
            <span className={clsx('px-2 py-0.5 text-xs rounded-full', type.color)}>{log.type}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
