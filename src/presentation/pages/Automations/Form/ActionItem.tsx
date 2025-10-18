import { Trash2 } from 'lucide-react';
import { Button, Select } from '../../../components';
import { Action, Device } from '../../../../core/entities';
import { DeviceActionFields } from './DeviceActionFields';
import { getDeviceControlType } from '../../../utils/helpers';
import { useMemo } from 'react';

type Props = {
  action: Partial<Action>;
  devices: Device[];
  onRemove: () => void;
  onUpdate: (updates: Partial<Action>) => void;
};

export function ActionItem({ action, devices, onRemove, onUpdate }: Props) {
  const selectedDevice = useMemo(() => devices.find(
    (d) => d.id === (action.config as any)?.device_id
  ), [devices, action.config]);

  const controlType = selectedDevice
    ? getDeviceControlType(selectedDevice.device_type)
    : 'simple';

  return (
    <div className="flex gap-3 items-start p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
      <div className="flex-1 space-y-3">
        <Select
          label="Action Type"
          value={action.type || 'set_device_state'}
          onChange={(e) => {
            const type = e.target.value as Action['type'];
            onUpdate({
              type,
              config: type === 'set_device_state'
                ? { device_id: '', status: 'on' }
                : {},
            });
          }}
          options={[
            { value: 'set_device_state', label: 'Control Device' },
          ]}
        />

        {action.type === 'set_device_state' && (
          <>
            <Select
              label="Device"
              value={(action.config as any)?.device_id || ''}
              onChange={(e) => {
                const deviceId = e.target.value;
                onUpdate({
                  device_id: deviceId,
                  config: { ...(action.config as any), device_id: deviceId },
                });
              }}
              options={[
                { value: '', label: 'Select device' },
                ...devices
                  .filter((d) => d.type === 'actuator')
                  .map((d) => ({
                    value: d.id,
                    label: d.name,
                  })),
              ]}
              required
            />

            <DeviceActionFields
              type={controlType}
              config={(action.config as any) || {}}
              onChange={(newConfig) => onUpdate({ config: newConfig })}
            />
          </>
        )}
      </div>

      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={onRemove}
        className="text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 mt-6"
      >
        <Trash2 size={16} />
      </Button>
    </div>
  );
}
