
import { ActionWithDevice, ActivityLog, AutomationRuleWithDetails, Condition, DeviceWithRoom, Room, User } from "../../core/entities";

export const SIMULATED_ROOMS: Room[] = [
  {
    id: "cf1cea10-d6c9-430b-b6bf-a0f12b33c008",
    user_id: "6d1f9a35-5715-4455-bf50-ce24539c2099",
    name: "Living Room",
    created_at: "2025-10-17T18:23:57.500485+00:00",
    updated_at: "2025-10-17T18:23:57.500485+00:00"
  }
];

export const SIMULATED_DEVICES: DeviceWithRoom[] = [
  {
    id: "08333d34-f0a4-4ad7-a11b-ffe10b69ff5f",
    room_id: "cf1cea10-d6c9-430b-b6bf-a0f12b33c008",
    user_id: "6d1f9a35-5715-4455-bf50-ce24539c2099",
    name: "Fan Living Room",
    type: "actuator",
    device_type: "fan",
    status: "off",
    properties: {},
    created_at: "2025-10-17T18:48:09.719335+00:00",
    updated_at: "2025-10-17T19:33:13.357527+00:00",
    room: {
      id: "cf1cea10-d6c9-430b-b6bf-a0f12b33c008",
      name: "Living Room"
    }
  },
  {
    id: "427fdafd-deda-4708-b78b-03c426f6e42e",
    room_id: "cf1cea10-d6c9-430b-b6bf-a0f12b33c008",
    user_id: "6d1f9a35-5715-4455-bf50-ce24539c2099",
    name: "Living Room Motion Sensor",
    type: "sensor",
    device_type: "motion_sensor",
    status: "on",
    properties: {},
    created_at: "2025-10-17T18:27:21.516061+00:00",
    updated_at: "2025-10-17T19:18:34.651002+00:00",
    room: {
      "id": "cf1cea10-d6c9-430b-b6bf-a0f12b33c008",
      "name": "Living Room"
    }
  },
  {
    id: "ea6940f4-fe97-493c-aaa7-2cd1969b0787",
    room_id: "cf1cea10-d6c9-430b-b6bf-a0f12b33c008",
    user_id: "6d1f9a35-5715-4455-bf50-ce24539c2099",
    name: "Living Room Light",
    type: "actuator",
    device_type: "light",
    status: "on",
    properties: {},
    created_at: "2025-10-17T18:26:49.384317+00:00",
    updated_at: "2025-10-17T18:30:09.475046+00:00",
    room: {
      "id": "cf1cea10-d6c9-430b-b6bf-a0f12b33c008",
      "name": "Living Room"
    }
  }
];

export const SIMULATED_AUTOMATION_RULES: AutomationRuleWithDetails[] = [{
  id: "724ab906-544d-4f67-b472-f018f90e01c4",
  user_id: "6d1f9a35-5715-4455-bf50-ce24539c2099",
  name: "Evening Routine",
  description: "Turn on lights when it starts getting dark",
  enabled: true,
  created_at: "2025-10-17T18:29:45.083213+00:00",
  updated_at: "2025-10-17T20:12:00.407549+00:00",
  conditions: [
    {
      id: "3f0c7445-3724-4d42-853e-37c98b534f8d",
      type: "sensor",
      config: {
        value: "true",
        operator: "AND",
        sensor_id: "427fdafd-deda-4708-b78b-03c426f6e42e"
      },
      created_at: "2025-10-17T20:12:01.231776+00:00",
      automation_rule_id: "724ab906-544d-4f67-b472-f018f90e01c4"
    },
    {
      id: "74df9b15-d48f-49d6-8281-7a95e91e8204",
      type: "time",
      config: {
        time: "17:00",
        operator: "AND"
      },
      created_at: "2025-10-17T20:12:01.236151+00:00",
      automation_rule_id: "724ab906-544d-4f67-b472-f018f90e01c4"
    }
  ],
  actions: [
    {
      id: "41f4c87e-b907-4be4-beed-7a403783f230",
      type: "set_device_state",
      order: 0,
      config: {
        status: "on",
        device_id: "ea6940f4-fe97-493c-aaa7-2cd1969b0787",
        brightness: "90"
      },
      device: {
        id: "ea6940f4-fe97-493c-aaa7-2cd1969b0787",
        name: "Living Room Light"
      },
      device_id: "ea6940f4-fe97-493c-aaa7-2cd1969b0787",
      created_at: "2025-10-17T20:12:01.466718+00:00",
      automation_rule_id: "724ab906-544d-4f67-b472-f018f90e01c4"
    }
  ]
}];

export const SIMULATED_CONDITIONS: Array<Partial<Condition>> = [
    {
        id: "21a31a3c-4281-4c88-a4cb-fb59949c2302",
        type: "sensor",
        config: {
        value: "true",
        comparison: "=",
        operator: "AND",
        sensor_id: "427fdafd-deda-4708-b78b-03c426f6e42e"
        },
        created_at: "2025-10-17T19:20:49.873184+00:00",
        automation_rule_id: "724ab906-544d-4f67-b472-f018f90e01c4"
    },
    {
        id: "514aa262-80c8-4bb8-aa7d-a6e2c26d07a9",
        type: "time",
        config: {
        time: "17:00",
        operator: "AND"
        },
        created_at: "2025-10-17T19:20:49.87374+00:00",
        automation_rule_id: "724ab906-544d-4f67-b472-f018f90e01c4"
    }
];

export const SIMULATED_ACTIONS: Partial<ActionWithDevice>[] = [
    {
        id: "b909b7d5-57a9-48d4-baa5-3b03a8da3868",
        type: "set_device_state",
        order: 0,
        config: {
        brightness: "90",
        status: "on",
        device_id: "ea6940f4-fe97-493c-aaa7-2cd1969b0787"
        },
        device: {
        id: "ea6940f4-fe97-493c-aaa7-2cd1969b0787",
        name: "Living Room Light"
        },
        device_id: "ea6940f4-fe97-493c-aaa7-2cd1969b0787",
        created_at: "2025-10-17T19:20:50.035075+00:00",
        automation_rule_id: "724ab906-544d-4f67-b472-f018f90e01c4"
    }
];

export const SIMULATED_LOGS: ActivityLog[] = [
  {
    id: '1',
    type: 'automation',
    title: 'Morning Routine Executed',
    description: 'Turned on lights and started coffee maker',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    color: 'text-orange-600 bg-orange-100',
  },
  {
    id: '2',
    type: 'device',
    title: 'Living Room Light',
    description: 'Turned on manually',
    timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
    color: 'text-green-600 bg-green-100',
  },
  {
    id: '3',
    type: 'sensor',
    title: 'Temperature Sensor Alert',
    description: 'Temperature reached 25°C',
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
    color: 'text-blue-600 bg-blue-100',
  },
  {
    id: '4',
    type: 'automation',
    title: 'Night Mode Activated',
    description: 'Dimmed all lights and locked doors',
    timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000),
    color: 'text-orange-600 bg-orange-100',
  },
  {
    id: '5',
    type: 'device',
    title: 'Bedroom Fan',
    description: 'Speed set to medium',
    timestamp: new Date(Date.now() - 14 * 60 * 60 * 1000),
    color: 'text-green-600 bg-green-100',
  },
  {
    id: '6',
    type: 'sensor',
    title: 'Motion Detected',
    description: 'Motion sensor triggered in hallway',
    timestamp: new Date(Date.now() - 18 * 60 * 60 * 1000),
    color: 'text-blue-600 bg-blue-100',
  },
];

export const SIMULATED_USER: User = {
  id: '6d1f9a35-5715-4455-bf50-ce24539c2099',
  email: 'admin@example.com',
  full_name: 'Admin',
  created_at: '2025-10-17 15:44:53.335199+00',
  updated_at: '2025-10-17 15:44:53.335199+00',
};