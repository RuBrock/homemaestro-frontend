import { LucideIcon } from 'lucide-react';
import { Card } from '../../components';

type Props = {
  icon: LucideIcon;
  iconColor: string;
  bgColor: string;
  label: string;
  count: number;
};

export function ActivitySummaryCard({ icon: Icon, iconColor, bgColor, label, count }: Props) {
  return (
    <Card className="p-5">
      <div className="flex items-center gap-3">
        <div className={`p-3 rounded-lg ${bgColor}`}>
          <Icon size={24} className={iconColor} />
        </div>
        <div>
          <p className="text-sm text-gray-600 dark:text-gray-400">{label}</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{count}</p>
        </div>
      </div>
    </Card>
  );
}