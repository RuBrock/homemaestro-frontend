import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button } from '../../../components';
import { ConditionList } from './ConditionList';
import { ActionList } from './ActionList';
import { SIMULATED_DEVICES, SIMULATED_ACTIONS, SIMULATED_CONDITIONS } from '../../../../data/repositories';
import { ArrowLeft } from 'lucide-react';
import { Card, Input } from '../../../components';
import { Action, Condition } from '../../../../core/entities';

const simulatedAutomationRuleFormData = {
  name: "Evening Routine",
  description: "Turn on lights when it starts getting dark",
  enabled: true,
};

export function AutomationFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [devices] = useState(SIMULATED_DEVICES);
  const [formData, setFormData] = useState({ name: '', description: '', enabled: true });
  const [conditions, setConditions] = useState<Array<Partial<Condition>>>([]);
  const [actions, setActions] = useState<Array<Partial<Action>>>([]);

  useEffect(() => {
    if (id) {
      setFormData(simulatedAutomationRuleFormData);
      setConditions(SIMULATED_CONDITIONS);
      setActions(SIMULATED_ACTIONS);
    }
  }, [id]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    navigate('/automation');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => navigate('/automation')}>
                <ArrowLeft size={20} />
            </Button>
            <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {id ? 'Edit' : 'Create'} Automation Rule
                </h2>
                <p className="text-gray-600 dark:text-gray-400">Define conditions and actions for your automation</p>
            </div>
        </div>

      <form onSubmit={handleSubmit} className="space-y-6">
            <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Basic Information</h3>
                <div className="space-y-4">
                <Input
                    label="Automation Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Morning Routine"
                    required
                />
    
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Description</label>
                    <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Turn on lights and start coffee maker"
                    className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    rows={3}
                    />
                </div>
                </div>
            </Card>

        <ConditionList
          conditions={conditions}
          devices={devices}
          onAdd={() => setConditions([...conditions, { type: 'time', config: { time: '12:00' } }])}
          onRemove={(i) => setConditions(conditions.filter((_, index) => index !== i))}
          onUpdate={(i, updates) => {
            const next = [...conditions];
            next[i] = { ...next[i], ...updates };
            setConditions(next);
          }}
        />

        <ActionList
          actions={actions}
          devices={devices}
          onAdd={() =>
            setActions([...actions, { type: 'set_device_state', config: { device_id: '', status: 'on' } }])
          }
          onRemove={(i) => setActions(actions.filter((_, index) => index !== i))}
          onUpdate={(i, updates) => {
            const next = [...actions];
            next[i] = { ...next[i], ...updates };
            setActions(next);
          }}
        />

        <div className="flex gap-3 justify-end">
          <Button variant="secondary" onClick={() => navigate('/automation')}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" disabled={loading}>
            {loading ? 'Saving...' : id ? 'Update Automation' : 'Create Automation'}
          </Button>
        </div>
      </form>
    </div>
  );
}
