import { useState } from 'react';
import { Bell, Zap, Power, Radio } from 'lucide-react';
import { Card } from '../../components';
import { SIMULATED_LOGS } from '../../../data/repositories';
import { ActivityLog } from '../../../core/entities';
import { ActivitySummaryCard } from './ActivitySummaryCard';
import { ActivityLogItem } from './ActivityLogItem';
import { ActivityNotificationSettingsModal } from './ActivityNotificationSettingsModal';
import { Header } from '../../components/Header';

export function ActivityPage() {
  const [logs] = useState<ActivityLog[]>(SIMULATED_LOGS);
  const [isNotificationModalOpen, setIsNotificationModalOpen] = useState(false);

  return (
    <div className="space-y-6">
      <Header 
        title="Activity Logs" 
        subtitle="View your automation and device activity" 
        buttonOnClick={() => setIsNotificationModalOpen(true)} 
        buttonLabel='Notification Settings' 
        buttonIcon={Bell}
      />

      <div className="grid gap-4 md:grid-cols-3 mb-6">
        <ActivitySummaryCard
          icon={Zap}
          iconColor="text-orange-600"
          bgColor="bg-orange-100"
          label="Automations"
          count={logs.filter((l) => l.type === 'automation').length}
        />
        <ActivitySummaryCard
          icon={Power}
          iconColor="text-green-600"
          bgColor="bg-green-100"
          label="Device Actions"
          count={logs.filter((l) => l.type === 'device').length}
        />
        <ActivitySummaryCard
          icon={Radio}
          iconColor="text-blue-600"
          bgColor="bg-blue-100"
          label="Sensor Events"
          count={logs.filter((l) => l.type === 'sensor').length}
        />
      </div>

      <Card className="divide-y divide-gray-100 dark:divide-gray-700">
        {logs.map((log) => (
          <ActivityLogItem key={log.id} log={log} />
        ))}
      </Card>

      <ActivityNotificationSettingsModal
        isOpen={isNotificationModalOpen}
        onClose={() => setIsNotificationModalOpen(false)}
      />
    </div>
  );
}
