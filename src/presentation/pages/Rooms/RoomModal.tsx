import { Modal, Input, Button } from '../../components';
import { Room } from '../../../core/entities';
import { useEffect, useState } from 'react';

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (form: { name: string }) => void;
  initialData?: Room | null;
};

export function RoomModal({ isOpen, onClose, onSubmit, initialData }: Props) {
  const [formData, setFormData] = useState({
    name: initialData?.name || '',
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name,
      });
    } else {
      setFormData({
        name: '',
      });
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? 'Edit Room' : 'Add Room'}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Room Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="Living Room"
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
