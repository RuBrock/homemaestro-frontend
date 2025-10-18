import { Plus } from 'lucide-react';
import { Button, Card } from '../../../components';
import { ConditionItem } from './ConditionItem';
import { Condition, DeviceWithRoom } from '../../../../core/entities';

type Props = {
  conditions: Array<Partial<Condition> & { operator?: 'AND' | 'OR' }>;
  devices: DeviceWithRoom[];
  onAdd: () => void;
  onRemove: (index: number) => void;
  onUpdate: (index: number, updates: Partial<Condition>) => void;
};

export function ConditionList({ conditions, devices, onAdd, onRemove, onUpdate }: Props) {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Conditions</h3>
        <Button type="button" variant="secondary" size="sm" onClick={onAdd}>
          <Plus size={16} className="mr-1" />
          Add Condition
        </Button>
      </div>

      <div className="space-y-3">
        {conditions.map((condition, i) => (
          <ConditionItem
            key={condition?.id || i}
            devices={devices}
            condition={condition}
            onRemove={() => onRemove(i)}
            onUpdate={(updates) => onUpdate(i, updates)}
            showOperator={i > 0}
          />
        ))}

        {conditions.length === 0 && (
          <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-4">
            No conditions defined yet.
          </p>
        )}
      </div>
    </Card>
  );
}
