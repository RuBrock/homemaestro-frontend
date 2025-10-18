import { useMemo } from 'react';
import { clsx } from 'clsx';
import { Edit2, Trash2 } from 'lucide-react';
import { Card, Button } from '../../components';
import { Room, Device } from '../../../core/entities';

type Props = {
  room: Room;
  devices: Device[];
  onEdit: (room: Room) => void;
  onDelete: (roomId: string) => void;
};

export function RoomCard({ room, devices, onEdit, onDelete }: Props) {
  const activeDevices = useMemo(() => devices.filter((d) => d.status === 'on').length, [devices]);

  return (
    <Card className="p-5">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 dark:text-white text-lg mb-1">{room.name}</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {devices.length} device{devices.length !== 1 ? 's' : ''}
          </p>
          {activeDevices > 0 && (
            <p className="text-xs text-green-600 mt-1">{activeDevices} active</p>
          )}
        </div>
      </div>

      <div className="space-y-2 mb-4">
        {devices.slice(0, 3).map((device) => (
          <div key={device.id} className="flex items-center gap-2 text-sm">
            <div
              className={clsx('w-2 h-2 rounded-full',
                device.status === 'on'
                    ? 'bg-green-500'
                    : 'bg-gray-300'
              )}
            ></div>
            <span className="text-gray-700 dark:text-gray-300">{device.name}</span>
          </div>
        ))}
        {devices.length > 3 && (
          <p className="text-xs text-gray-500 dark:text-gray-400">+{devices.length - 3} more</p>
        )}
        {devices.length === 0 && (
          <p className="text-sm text-gray-500 dark:text-gray-400">No devices yet</p>
        )}
      </div>

      <div className="flex items-center justify-end gap-2 pt-3 border-t border-gray-100 dark:border-gray-700">
        <Button variant="ghost" size="sm" onClick={() => onEdit(room)}>
          <Edit2 size={16} />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onDelete(room.id)}
          className="text-red-600 hover:bg-red-50"
        >
          <Trash2 size={16} />
        </Button>
      </div>
    </Card>
  );
}
