import { Home, Cpu, Zap, DoorOpen, Activity } from 'lucide-react';

export const NAVIGATION_ITEMS = [
  { name: 'Dashboard', path: '/', icon: Home },
  { name: 'Rooms', path: '/rooms', icon: DoorOpen },
  { name: 'Devices', path: '/devices', icon: Cpu },
  { name: 'Automation', path: '/automation', icon: Zap },
  { name: 'Activity', path: '/activity', icon: Activity },
];

export const DEVICE_TYPE_OPTIONS = [
  { value: 'light', label: 'Light' },
  { value: 'fan', label: 'Fan' },
  { value: 'tv', label: 'TV' },
  { value: 'thermostat', label: 'Thermostat' },
  { value: 'lock', label: 'Smart Lock' },
  { value: 'camera', label: 'Camera' },
  { value: 'temperature_sensor', label: 'Temperature Sensor' },
  { value: 'motion_sensor', label: 'Motion Sensor' },
  { value: 'door_sensor', label: 'Door Sensor' },
  { value: 'humidity_sensor', label: 'Humidity Sensor' },
];

export const CONDITION_TYPE_OPTIONS = [
  { value: 'time', label: 'Time-based' },
  { value: 'sensor', label: 'Sensor-based' },
];

export const CONDITION_OPERATOR_OPTIONS = [
  { value: '', label: 'Select operator' },
  { value: '=', label: 'Equal (=)' },
  { value: '>', label: 'Greater than (>)' },
  { value: '>=', label: 'Greater or equal (>=)' },
  { value: '<', label: 'Less than (<)' },
  { value: '<=', label: 'Less or equal (<=)' },
]

export const DEVICE_STATUS_OPTIONS = [{ value: 'on', label: 'Turn On' }, { value: 'off', label: 'Turn Off' }]

export const FAN_SPEED_OPTIONS = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
];