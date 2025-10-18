import { Card } from '../../components';
import { DeviceWithRoom, Room } from '../../../core/entities';
import { clsx } from 'clsx';

type Props = {
  room: Room;
  devices: DeviceWithRoom[];
};

export function DashboardRoomCard({ room, devices }: Props) {
  return (
    <Card className="p-5">
      <h4 className="font-semibold text-gray-900 dark:text-white mb-3">{room.name}</h4>
      <div className="space-y-2">
        {devices.length === 0 ? (
          <p className="text-sm text-gray-500 dark:text-gray-400">No devices</p>
        ) : (
          devices.slice(0, 3).map((device) => (
            <div key={device.id} className="flex items-center gap-2">
              <div
                className={clsx('w-2 h-2 rounded-full',
                  device.status === 'on'
                    ? 'bg-green-500'
                    : 'bg-gray-300'
                )}
              ></div>
              <span className="text-sm text-gray-700 dark:text-gray-300">{device.name}</span>
            </div>
          ))
        )}
        {devices.length > 3 && (
          <p className="text-xs text-gray-500 dark:text-gray-400">
            +{devices.length - 3} more devices
          </p>
        )}
      </div>
    </Card>
  );
}
