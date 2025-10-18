import { Edit2, Trash2, Clock, Zap } from 'lucide-react';
import { Button, Card, Toggle } from '../../components';
import { AutomationRuleWithDetails } from '../../../core/entities';
import { getConditionDescription } from '../../utils/helpers';

type Props = {
  rule: AutomationRuleWithDetails;
  onToggle: (id: string, enabled: boolean) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string) => void;
};

export function AutomationRuleCard({ rule, onToggle, onDelete, onEdit }: Props) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3 flex-1">
          <div className={`p-2 rounded-lg ${rule.enabled ? 'bg-orange-100' : 'bg-gray-100'}`}>
            <Zap size={20} className={rule.enabled ? 'text-orange-600' : 'text-gray-400'} />
          </div>
          <div className="flex-1">
            <h4 className="font-semibold text-gray-900 dark:text-white">{rule.name}</h4>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 flex items-center gap-1">
              <Clock size={12} />
              {getConditionDescription(rule)}
            </p>
          </div>
        </div>
        <Toggle checked={rule.enabled} onChange={(val) => onToggle(rule.id, val)} />
      </div>

      {rule.description && (
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{rule.description}</p>
      )}

      {rule.conditions && rule.conditions.length > 0 && (
        <div className="mb-3">
          <p className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Conditions:</p>
          <p className="text-xs text-gray-600 dark:text-gray-400">
            {rule.conditions.length} condition{rule.conditions.length !== 1 ? 's' : ''}
          </p>
        </div>
      )}

      {rule.actions && rule.actions.length > 0 && (
        <div className="mb-3">
          <p className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Actions:</p>
          <div className="space-y-1">
            {rule.actions.slice(0, 2).map((action) => (
              <div key={action.id} className="text-sm text-gray-700 dark:text-gray-300 flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
                {action.device?.name || action.type}
              </div>
            ))}
            {rule.actions.length > 2 && (
              <p className="text-xs text-gray-500 dark:text-gray-400">
                +{rule.actions.length - 2} more
              </p>
            )}
          </div>
        </div>
      )}

      <div className="flex items-center justify-end gap-2 pt-3 border-t border-gray-100 dark:border-gray-700">
        <Button variant="ghost" size="sm" onClick={() => onEdit(rule.id)}>
          <Edit2 size={16} />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onDelete(rule.id)}
          className="text-red-600 hover:bg-red-50"
        >
          <Trash2 size={16} />
        </Button>
      </div>
    </Card>
  );
}
