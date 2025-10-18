import { Zap } from 'lucide-react';
import { Card, Toggle } from '../../components';
import { AutomationRuleWithDetails } from '../../../core/entities';
import { getConditionDescription } from '../../utils/helpers';

type Props = {
  rule: AutomationRuleWithDetails;
  onToggle: (ruleId: string, enabled: boolean) => void;
};

export function DashboardAutomationRuleCard({ rule, onToggle }: Props) {
  return (
    <Card className="p-5 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="bg-orange-100 p-2 rounded-lg">
            <Zap size={20} className="text-orange-600" />
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white">{rule.name}</h4>
            <p className="text-xs text-gray-500 dark:text-gray-400">{getConditionDescription(rule)}</p>
          </div>
        </div>
        <Toggle checked={rule.enabled} onChange={(enabled) => onToggle(rule.id, enabled)} />
      </div>

      {rule.actions && rule.actions.length > 0 && (
        <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-700">
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Actions:</p>
          <div className="space-y-1">
            {rule.actions.slice(0, 2).map((action) => (
              <div key={action.id} className="text-sm text-gray-700 dark:text-gray-300 flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
                {action.device?.name || action.type}
              </div>
            ))}
            {rule.actions.length > 2 && (
              <p className="text-xs text-gray-500">+{rule.actions.length - 2} more</p>
            )}
          </div>
        </div>
      )}
    </Card>
  );
}
