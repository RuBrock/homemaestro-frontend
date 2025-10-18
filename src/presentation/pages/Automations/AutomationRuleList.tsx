import { AutomationRuleWithDetails } from '../../../core/entities';
import { AutomationRuleCard } from './AutomationRuleCard';

type Props = {
  rules: AutomationRuleWithDetails[];
  onToggle: (id: string, enabled: boolean) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string) => void;
};

export function AutomationRuleList({ rules, onToggle, onDelete, onEdit }: Props) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {rules.length === 0 ? (
          <div className="col-span-full text-center py-8">
            <p className="text-gray-500 dark:text-gray-400">No automation rules found. Create one to get started.</p>
          </div>
        ) : (
            rules.map((rule) => (
                <AutomationRuleCard
                key={rule.id}
                rule={rule}
                onToggle={onToggle}
                onDelete={onDelete}
                onEdit={onEdit}
                />
            ))
        )}
    </div>
  );
}
