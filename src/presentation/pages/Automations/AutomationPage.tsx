import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AutomationRuleWithDetails } from '../../../core/entities';
import { SIMULATED_AUTOMATION_RULES } from '../../../data/repositories';
import { AutomationRuleList } from './AutomationRuleList';
import { Header } from '../../components/Header';

export function AutomationPage() {
  const navigate = useNavigate();
  const [automationRules, setAutomationRules] = useState<AutomationRuleWithDetails[]>(SIMULATED_AUTOMATION_RULES);
  const [loading] = useState(false);

  const toggleRule = (id: string, enabled: boolean) => {
    setAutomationRules((prev) => prev.map((r) => (r.id === id ? { ...r, enabled } : r)));
  };

  const handleDelete = (id: string) => {
    if (!confirm('Are you sure you want to delete this automation rule?')) return;
    setAutomationRules((prev) => prev.filter((r) => r.id !== id));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-500">
        Loading...
      </div>
    );
  }

  return (
    <div className="space-y-6">
        <Header
            title="Automation Rules" 
            subtitle="Create and manage smart home automations" 
            buttonOnClick={() => navigate('/automation/new')} 
            buttonLabel='New Automation' 
            buttonIcon={Plus}
        />

        <AutomationRuleList
          rules={automationRules}
          onToggle={toggleRule}
          onDelete={handleDelete}
          onEdit={(id) => navigate(`/automation/edit/${id}`)}
        />
    </div>
  );
}
