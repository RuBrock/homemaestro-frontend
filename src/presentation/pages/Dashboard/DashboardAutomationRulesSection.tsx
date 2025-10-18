import { Card } from '../../components';
import { AutomationRuleWithDetails } from '../../../core/entities';
import { DashboardAutomationRuleCard } from './DashboardAutomationRuleCard';

type Props = {
  rules: AutomationRuleWithDetails[];
  onToggle: (ruleId: string, enabled: boolean) => void;
};

export function DashboardAutomationRulesSection({ rules, onToggle }: Props) {
  return (
    <section>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Active Automation Rules</h3>

      {rules.length === 0 ? (
        <Card className="p-6 text-center">
          <p className="text-gray-600 dark:text-gray-400">No active automation rules. Create one to get started!</p>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {rules.map((rule) => (
            <DashboardAutomationRuleCard key={rule.id} rule={rule} onToggle={onToggle} />
          ))}
        </div>
      )}
    </section>
  );
}
