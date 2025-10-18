import { Input, Select } from '../../../components';
import { DEVICE_STATUS_OPTIONS, FAN_SPEED_OPTIONS } from '../../../utils/constants';

type Props = {
  type: string;
  config: any;
  onChange: (newConfig: any) => void;
};

export function DeviceActionFields({ type, config, onChange }: Props) {
  if (type === 'fan') {
    return (
      <>
        <Select
          label="Status"
          value={config.status || 'on'}
          onChange={(e) => onChange({ ...config, status: e.target.value })}
          options={DEVICE_STATUS_OPTIONS}
        />
        {config.status === 'on' && (
          <Select
            label="Fan Speed"
            value={config.speed || 'medium'}
            onChange={(e) => onChange({ ...config, speed: e.target.value })}
            options={FAN_SPEED_OPTIONS}
          />
        )}
      </>
    );
  }

  if (type === 'thermostat') {
    return (
      <>
        <Select
          label="Status"
          value={config.status || 'on'}
          onChange={(e) => onChange({ ...config, status: e.target.value })}
          options={DEVICE_STATUS_OPTIONS}
        />
        {config.status === 'on' && (
          <Input
            label="Temperature (°C)"
            type="number"
            min="16"
            max="30"
            value={config.temperature || '22'}
            onChange={(e) => onChange({ ...config, temperature: e.target.value })}
          />
        )}
      </>
    );
  }

  if (type === 'light') {
    return (
      <>
        <Select
          label="Status"
          value={config.status || 'on'}
          onChange={(e) => onChange({ ...config, status: e.target.value })}
          options={DEVICE_STATUS_OPTIONS}
        />
        {config.status === 'on' && (
          <Input
            label="Brightness (%)"
            type="number"
            min="0"
            max="100"
            value={config.brightness || '100'}
            onChange={(e) => onChange({ ...config, brightness: e.target.value })}
          />
        )}
      </>
    );
  }

  return (
    <Select
      label="Status"
      value={config.status || 'on'}
      onChange={(e) => onChange({ ...config, status: e.target.value })}
      options={DEVICE_STATUS_OPTIONS}
    />
  );
}
