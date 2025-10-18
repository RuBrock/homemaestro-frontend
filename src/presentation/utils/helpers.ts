import { AutomationRuleWithDetails } from "../../core/entities";

export const formatTimestamp = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
    if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    return 'Just now';
};

export const getConditionDescription = (rule: AutomationRuleWithDetails): string => {
  if (!rule.conditions || rule.conditions.length === 0) return 'No conditions';
  const condition = rule.conditions[0];

  if (condition.type === 'time') {
    const config = condition.config as any;
    return `At ${config.time || 'Not set'}`;
  } else if (condition.type === 'sensor') {
    return 'When sensor triggers';
  } 

  return 'Custom trigger';
};

export const getDeviceControlType = (deviceType: string) => {
  const fanTypes = ['fan'];
  const thermostatTypes = ['thermostat', 'air_conditioner', 'heater'];
  const lightTypes = ['light'];

  if (fanTypes.includes(deviceType)) return 'fan';
  if (thermostatTypes.includes(deviceType)) return 'thermostat';
  if (lightTypes.includes(deviceType)) return 'light';
  return 'simple';
};
