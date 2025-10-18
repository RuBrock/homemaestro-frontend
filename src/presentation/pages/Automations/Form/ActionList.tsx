import { Plus } from 'lucide-react';
import { Button, Card } from '../../../components';
import { Action } from '../../../../core/entities';
import { ActionItem } from './ActionItem';
import { Device } from '../../../../core/entities';

type Props = {
  actions: Partial<Action>[];
  devices: Device[];
  onAdd: () => void;
  onRemove: (index: number) => void;
  onUpdate: (index: number, updates: Partial<Action>) => void;
};

export function ActionList({ actions, devices, onAdd, onRemove, onUpdate }: Props) {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Actions</h3>
        <Button type="button" variant="secondary" size="sm" onClick={onAdd}>
          <Plus size={16} className="mr-1" />
          Add Action
        </Button>
      </div>

      <div className="space-y-3">
        {actions.map((action, i) => (
          <ActionItem
            key={action?.id || i}
            action={action}
            devices={devices}
            onRemove={() => onRemove(i)}
            onUpdate={(updates) => onUpdate(i, updates)}
          />
        ))}

        {actions.length === 0 && (
          <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-4">
            No actions defined yet.
          </p>
        )}
      </div>
    </Card>
  );
}
