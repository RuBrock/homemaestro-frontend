import { User } from 'lucide-react';
import { Card } from '../components';
import { useAuth } from '../hooks/useAuth';

export function ProfilePage() {
  const { user } = useAuth();

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Profile</h2>
          <p className="text-gray-600 dark:text-gray-400">Manage your account settings</p>
        </div>
      </div>

      <Card className="p-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white text-2xl font-semibold">
            {user?.full_name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{user?.full_name}</h3>
            <p className="text-gray-600 dark:text-gray-400">{user?.email}</p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name</label>
            <p className="text-gray-900 dark:text-white">{user?.full_name}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
            <p className="text-gray-900 dark:text-white">{user?.email}</p>
          </div>
        </div>
          
      </Card>

      <Card className="p-6">
        <div className="flex items-start gap-3">
          <User size={20} className="text-gray-500 dark:text-gray-400 mt-0.5" />
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Account Information</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">Member since {new Date(user?.created_at || '').toLocaleDateString()}</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
