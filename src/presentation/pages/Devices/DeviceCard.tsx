import { clsx } from 'clsx';
import { useMemo } from 'react';
import { Edit2, Trash2 } from 'lucide-react';
import { Button, Card, Toggle } from '../../components';
import { DeviceWithRoom } from '../../../core/entities';

type Props = {
  device: DeviceWithRoom;
  onEdit: (device: DeviceWithRoom) => void;
  onDelete: (id: string) => void;
  onToggle: (id: string, currentStatus: string) => void;
};

export function DeviceCard({ device, onEdit, onDelete, onToggle }: Props) {
  const isSensor = useMemo(() => device.type === 'sensor', [device.type]);
  const isActive = useMemo(() => device.status === 'on', [device.status]);

  return (
    <Card className="p-5">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <div
              className={clsx(`w-3 h-3 rounded-full`, isActive ? 'bg-green-500' : 'bg-gray-300')}
            ></div>
            <h3 className="font-semibold text-gray-900 dark:text-white">{device.name}</h3>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400">{device.device_type}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">{device.room?.name}</p>
        </div>
        <Toggle checked={isActive} onChange={() => onToggle(device.id, device.status)} />
      </div>

      <div className="flex items-center gap-2 mt-4 pt-3 border-t border-gray-100 dark:border-gray-700">
        <span
          className={clsx(`px-2 py-1 text-xs rounded-full`, isSensor ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700')}
        >
          {device.type}
        </span>
        <div className="flex-1" />
        <Button variant="ghost" size="sm" onClick={() => onEdit(device)}>
          <Edit2 size={16} className="text-gray-600 dark:text-gray-400" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onDelete(device.id)}
          className="text-red-600 hover:bg-red-50"
        >
          <Trash2 size={16} className="text-red-600 dark:text-red-400" />
        </Button>
      </div>
    </Card>
  );
}
