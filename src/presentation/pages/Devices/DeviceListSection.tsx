import clsx from 'clsx';
import { DeviceWithRoom } from '../../../core/entities';
import { DeviceCard } from './DeviceCard';

type Props = {
  title: string;
  color: string;
  devices: DeviceWithRoom[];
  onEdit: (device: DeviceWithRoom) => void;
  onDelete: (id: string) => void;
  onToggle: (id: string, status: string) => void;
};

export function DeviceListSection({ title, color, devices, onEdit, onDelete, onToggle }: Props) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <div className={clsx(`w-1 h-6 rounded`, color)}></div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{title}</h3>
        <span className="text-sm text-gray-500 dark:text-gray-400">({devices.length})</span>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {devices.length === 0 ? (
          <div className="col-span-full text-center py-8">
            <p className="text-gray-500 dark:text-gray-400">No {title.toLowerCase()} found. Add one to get started.</p>
          </div>
        ) : (
          devices.map((device) => (
            <DeviceCard
              key={device.id}
              device={device}
              onEdit={onEdit}
              onDelete={onDelete}
              onToggle={onToggle}
            />
          ))
        )}
      </div>
    </div>
  );
}
