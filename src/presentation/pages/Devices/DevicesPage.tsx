import { useState } from 'react';
import { Plus } from 'lucide-react';
import { DeviceListSection } from './DeviceListSection';
import { DeviceModal } from './DeviceModal';
import { DeviceWithRoom, Device, Room } from '../../../core/entities';
import { SIMULATED_DEVICES, SIMULATED_ROOMS } from '../../../data/repositories';
import { Header } from '../../components/Header';

export function DevicesPage() {
  const [devices, setDevices] = useState<DeviceWithRoom[]>(SIMULATED_DEVICES);
  const [rooms] = useState<Room[]>(SIMULATED_ROOMS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDevice, setEditingDevice] = useState<Device | null>(null);

  const handleOpenModal = (device?: Device) => {
    setEditingDevice(device || null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => setIsModalOpen(false);

  const handleSubmit = (_form: any) => {
    handleCloseModal();
  };

  const handleDelete = (id: string) => {
    if (!confirm('Are you sure you want to delete this device?')) return;
      
    setDevices((prev) => prev.filter((d) => d.id !== id));
  };

  const handleToggle = (id: string, currentStatus: string) => {
    const newStatus = currentStatus === 'on' ? 'off' : 'on';

    setDevices(prev => prev.map(d => d.id === id ? { ...d, status: newStatus } : d));
  };

  return (
    <div className="space-y-6">
        <Header
            title="Devices" 
            subtitle="Manage all your smart devices" 
            buttonOnClick={() => handleOpenModal()} 
            buttonLabel='Add Device' 
            buttonIcon={Plus}
        />

      <div className="space-y-8">
        <DeviceListSection
          title="Actuators"
          color="bg-green-500"
          devices={devices.filter((d) => d.type === 'actuator')}
          onEdit={handleOpenModal}
          onDelete={handleDelete}
          onToggle={handleToggle}
        />

        <DeviceListSection
          title="Sensors"
          color="bg-blue-500"
          devices={devices.filter((d) => d.type === 'sensor')}
          onEdit={handleOpenModal}
          onDelete={handleDelete}
          onToggle={handleToggle}
        />
      </div>

      <DeviceModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleSubmit}
        initialData={editingDevice}
        rooms={rooms}
      />
    </div>
  );
}
