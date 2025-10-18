import { useState, useEffect } from 'react';
import { Modal, Input, Button, Select } from '../../components';
import { Device, Room } from '../../../core/entities';
import { DEVICE_TYPE_OPTIONS } from '../../utils/constants';

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (form: {
    name: string;
    type: 'sensor' | 'actuator';
    device_type: string;
    room_id: string;
  }) => void;
  initialData?: Device | null;
  rooms: Room[];
};

export function DeviceModal({ isOpen, onClose, onSubmit, initialData, rooms }: Props) {
  const [formData, setFormData] = useState({
    name: '',
    type: 'actuator' as 'sensor' | 'actuator',
    device_type: '',
    room_id: '',
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name,
        type: initialData.type,
        device_type: initialData.device_type,
        room_id: initialData.room_id,
      });
    } else {
      setFormData({
        name: '',
        type: 'actuator',
        device_type: '',
        room_id: rooms[0]?.id || '',
      });
    }
  }, [initialData, rooms]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? 'Edit Device' : 'Add Device'}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Device Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />

        <Select
          label="Device Type"
          value={formData.device_type}
          onChange={(e) => setFormData({ ...formData, device_type: e.target.value })}
          options={DEVICE_TYPE_OPTIONS}
          required
        />

        <Select
          label="Type"
          value={formData.type}
          onChange={(e) =>
            setFormData({ ...formData, type: e.target.value as 'sensor' | 'actuator' })
          }
          options={[
            { value: 'actuator', label: 'Actuator' },
            { value: 'sensor', label: 'Sensor' },
          ]}
          required
        />

        <Select
          label="Room"
          value={formData.room_id}
          onChange={(e) => setFormData({ ...formData, room_id: e.target.value })}
          options={rooms.map((r) => ({ value: r.id, label: r.name }))}
          required
        />

        <div className="flex gap-3 justify-end pt-4">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            {initialData ? 'Update' : 'Create'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
