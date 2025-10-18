import { Button, Card } from '../../components';
import { useNavigate } from 'react-router-dom';
import { Room, DeviceWithRoom } from '../../../core/entities';
import { DashboardRoomCard } from './DashboardRoomCard';

type Props = {
  rooms: Room[];
  getDevicesByRoom: (roomId: string) => DeviceWithRoom[];
};

export function DashboardRoomsSection({ rooms, getDevicesByRoom }: Props) {
  const navigate = useNavigate();

  return (
    <section>
      <div className="flex items-start justify-between mb-4 flex-col gap-4 md:flex-row md:items-center">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Rooms & Devices</h3>

        <div className="flex items-center gap-3">
          <Button variant="secondary" onClick={() => navigate('/rooms')}>
            Manage Rooms
          </Button>
          <Button variant="secondary" onClick={() => navigate('/devices')}>
            Manage Devices
          </Button>
        </div>
      </div>

      {rooms.length === 0 ? (
        <Card className="p-6 text-center">
          <p className="text-gray-600 dark:text-gray-400">No rooms and devices found. Create one to get started!</p>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {rooms.map((room) => (
            <DashboardRoomCard key={room.id} room={room} devices={getDevicesByRoom(room.id)} />
          ))}
        </div>
      )}
    </section>
  );
}
