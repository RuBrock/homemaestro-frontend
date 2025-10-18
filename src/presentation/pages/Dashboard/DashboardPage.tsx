import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { DashboardAutomationRulesSection } from './DashboardAutomationRulesSection';
import { DashboardRoomsSection } from './DashboardRoomsSection';
import { SIMULATED_AUTOMATION_RULES, SIMULATED_DEVICES, SIMULATED_ROOMS } from '../../../data/repositories';
import { AutomationRuleWithDetails, DeviceWithRoom, Room } from '../../../core/entities';
import { Plus } from 'lucide-react';
import { Header } from '../../components/Header';

export function DashboardPage() {
  const navigate = useNavigate();

  const [automationRules, setAutomationRules] = useState<AutomationRuleWithDetails[]>(SIMULATED_AUTOMATION_RULES);
  const [devices] = useState<DeviceWithRoom[]>(SIMULATED_DEVICES);
  const [rooms] = useState<Room[]>(SIMULATED_ROOMS);
  const [loading] = useState(false);

  const toggleRule = (ruleId: string, enabled: boolean) => {
    setAutomationRules((prev) =>
      prev.map((r) => (r.id === ruleId ? { ...r, enabled } : r)).filter((r) => r.enabled)
    );
  };

  const getDevicesByRoom = useCallback(
    (roomId: string) => devices.filter((d) => d.room_id === roomId),
    [devices]
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Header
        title="Dashboard" 
        subtitle="Manage your smart home" 
        buttonOnClick={() => navigate('/automation/new')} 
        buttonLabel='New Automation' 
        buttonIcon={Plus}
      />
      <DashboardAutomationRulesSection rules={automationRules} onToggle={toggleRule} />
      <DashboardRoomsSection rooms={rooms} getDevicesByRoom={getDevicesByRoom} />
    </div>
  );
}
