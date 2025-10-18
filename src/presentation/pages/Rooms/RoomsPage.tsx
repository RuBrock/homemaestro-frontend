import { useCallback, useEffect, useState } from 'react';
import { RoomModal } from './RoomModal';
import { Room, Device } from '../../../core/entities';
import { SIMULATED_DEVICES, SIMULATED_ROOMS } from '../../../data/repositories';
import { Header } from '../../components/Header';
import { Plus } from 'lucide-react';
import { RoomCard } from './RoomCard';

export function RoomsPage() {
  const [rooms, setRooms] = useState<Room[]>(SIMULATED_ROOMS);
  const [devicesByRoom, setDevicesByRoom] = useState<Record<string, Device[]>>({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRoom, setEditingRoom] = useState<Room | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = useCallback(() => {
    const deviceMap: Record<string, Device[]> = {};
    SIMULATED_DEVICES.forEach(device => {
      if (!deviceMap[device.room_id]) {
        deviceMap[device.room_id] = [];
      }
      deviceMap[device.room_id].push(device);
    });
    setDevicesByRoom(deviceMap);
  }, []);

  const handleOpenModal = (room?: Room) => {
    setEditingRoom(room || null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => setIsModalOpen(false);

  const handleSubmit = (_data: { name: string }) => {
    handleCloseModal();
  };

  const handleDelete = (roomId: string) => {
    const deviceCount = devicesByRoom[roomId]?.length || 0;
    if (deviceCount > 0) {
      alert(`Cannot delete room with ${deviceCount} device(s). Remove devices first.`);
      return;
    }
    if (!confirm('Are you sure you want to delete this room?')) return;
    setRooms((prev) => prev.filter((r) => r.id !== roomId));
  };

  return (
    <div className="space-y-6">
        <Header
            title="Rooms" 
            subtitle="Organize your devices by room" 
            buttonOnClick={() => handleOpenModal()} 
            buttonLabel='Add Room' 
            buttonIcon={Plus}
        />

        
        {rooms.length === 0 ? (
            <div className="col-span-full text-center py-8">
                <p className="text-gray-500 dark:text-gray-400">No rooms found. Add one to get started!</p>
            </div>
        ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {rooms.map((room) => (
                <RoomCard
                    key={room.id}
                    room={room}
                    devices={devicesByRoom[room.id] || []}
                    onEdit={handleOpenModal}
                    onDelete={handleDelete}
                />
            ))}
            </div>
        )}

      <RoomModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleSubmit}
        initialData={editingRoom}
      />
    </div>
  );
}
