export interface User {
  id: string;
  email: string;
  full_name: string;
  avatar_url?: string;
  created_at: string;
  updated_at: string;
}

export interface Room {
  id: string;
  user_id: string;
  name: string;
  created_at: string;
  updated_at: string;
}

export type DeviceType = 'sensor' | 'actuator';

export interface Device {
  id: string;
  room_id: string;
  user_id: string;
  name: string;
  type: DeviceType;
  device_type: string;
  status: string;
  properties: Record<string, any>;
  created_at: string;
  updated_at: string;
}

export interface DeviceWithRoom extends Device {
  room?: {
    id: string;
    name: string;
  };
}

export type ConditionType = 'time' | 'sensor';

export interface Condition {
  id: string;
  automation_rule_id: string;
  type: ConditionType;
  config: Record<string, any>;
  created_at: string;
  operator?: 'AND' | 'OR';
}

export type ActionType = 'set_device_state';

export interface Action {
  id: string;
  automation_rule_id: string;
  device_id?: string;
  type: ActionType;
  config: Record<string, any>;
  order: number;
  created_at: string;
}

export interface ActionWithDevice extends Action {
  device?: {
    id: string;
    name: string;
  };
}

export interface AutomationRule {
  id: string;
  user_id: string;
  name: string;
  description?: string;
  enabled: boolean;
  created_at: string;
  updated_at: string;
}

export interface AutomationRuleWithDetails extends AutomationRule {
  conditions?: Condition[];
  actions?: ActionWithDevice[];
}

export interface ActivityLog {
  id: string;
  type: 'automation' | 'device' | 'sensor';
  title: string;
  description: string;
  timestamp: Date;
  color: string;
}