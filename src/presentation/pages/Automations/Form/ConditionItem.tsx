import { Trash2 } from 'lucide-react';
import { Input, Select, Button } from '../../../components';
import { Condition } from '../../../../core/entities';
import { ConditionOperatorSelector } from './ConditionOperatorSelector';
import { Device } from '../../../../core/entities';
import { CONDITION_OPERATOR_OPTIONS, CONDITION_TYPE_OPTIONS } from '../../../utils/constants';

type Props = {
  condition: Partial<Condition> & { operator?: 'AND' | 'OR' };
  devices?: Device[];
  showOperator?: boolean;
  onRemove: () => void;
  onUpdate: (updates: Partial<Condition>) => void;
};

export function ConditionItem({
  condition,
  devices = [],
  showOperator = false,
  onRemove,
  onUpdate,
}: Props) {
  return (
    <div>
      {showOperator && (
        <ConditionOperatorSelector
          value={condition.operator || 'AND'}
          onClick={(operator) => onUpdate({ operator })}
        />
      )}

      <div className="flex gap-3 items-start p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
        <div className="flex-1 space-y-3">
          <Select
            label="Condition Type"
            value={condition.type || 'time'}
            onChange={(e) => {
              const type = e.target.value as Condition['type'];
              if (type === 'time') {
                onUpdate({ type, config: { time: '12:00' } });
              } else if (type === 'sensor') {
                onUpdate({
                  type,
                  config: { sensor_id: '', operator: '>', value: '' },
                });
              }
            }}
            options={CONDITION_TYPE_OPTIONS}
          />

          {condition.type === 'time' && (
            <Input
              label="Time"
              type="time"
              value={(condition.config as any)?.time || ''}
              onChange={(e) =>
                onUpdate({ config: { time: e.target.value } })
              }
              required
            />
          )}

          {condition.type === 'sensor' && (
            <>
              <Select
                label="Sensor"
                value={(condition.config as any)?.sensor_id || ''}
                onChange={(e) =>
                  onUpdate({
                    config: {
                      ...(condition.config as any),
                      sensor_id: e.target.value,
                    },
                  })
                }
                options={[
                  { value: '', label: 'Select sensor' },
                  ...devices
                    .filter((d) => d.type === 'sensor')
                    .map((d) => ({
                      value: d.id,
                      label: d.name,
                    })),
                ]}
                required
              />

              <div className="grid grid-cols-2 gap-3">
                <Select
                  label="Comparison"
                  value={(condition.config as any)?.operator || '='}
                  onChange={(e) =>
                    onUpdate({
                      config: {
                        ...(condition.config as any),
                        operator: e.target.value,
                      },
                    })
                  }
                  options={CONDITION_OPERATOR_OPTIONS}
                  required
                />

                <Input
                  label="Value"
                  type="text"
                  value={(condition.config as any)?.value || ''}
                  onChange={(e) =>
                    onUpdate({
                      config: {
                        ...(condition.config as any),
                        value: e.target.value,
                      },
                    })
                  }
                  placeholder="25 or true/false"
                  required
                />
              </div>
            </>
          )}
        </div>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={onRemove}
          className="text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 mt-6"
        >
          <Trash2 size={16} />
        </Button>
      </div>
    </div>
  );
}
