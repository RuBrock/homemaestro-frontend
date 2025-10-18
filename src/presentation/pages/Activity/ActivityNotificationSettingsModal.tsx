import { useState } from 'react';
import { MessageSquare } from 'lucide-react';
import { Modal, Input, Button } from '../../components';

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

export function ActivityNotificationSettingsModal({ isOpen, onClose }: Props) {
  const [settings, setSettings] = useState({
    discord_webhook: '',
    whatsapp_number: '',
  });

  const handleSave = () => {
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Notification Settings">
      <div className="space-y-6">
        <p className="text-gray-600 dark:text-gray-400">
          Configure your notification channels to receive alerts and updates.
        </p>

        <div className="space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <MessageSquare size={20} className="text-indigo-600" />
              <h4 className="font-semibold text-gray-900 dark:text-white">Discord</h4>
            </div>
            <Input
              label="Discord Webhook URL"
              value={settings.discord_webhook}
              onChange={(e) => setSettings({ ...settings, discord_webhook: e.target.value })}
              placeholder="https://discord.com/api/webhooks/..."
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
              Get real-time notifications in your Discord server.
            </p>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-3">
              <MessageSquare size={20} className="text-green-600" />
              <h4 className="font-semibold text-gray-900 dark:text-white">WhatsApp</h4>
            </div>
            <Input
              label="WhatsApp Number"
              value={settings.whatsapp_number}
              onChange={(e) => setSettings({ ...settings, whatsapp_number: e.target.value })}
              placeholder="+1234567890"
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
              Receive notifications via WhatsApp.
            </p>
          </div>
        </div>

        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
          <h5 className="font-medium text-blue-900 dark:text-blue-300 mb-2">What gets notified?</h5>
          <ul className="list-disc list-inside text-sm text-blue-800 dark:text-blue-300 space-y-1">
            <li>Automation rule executions</li>
            <li>Sensor threshold alerts</li>
            <li>Device status changes</li>
            <li>System errors and warnings</li>
          </ul>
        </div>

        <div className="flex gap-3 justify-end pt-4">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="button" variant="primary" onClick={handleSave}>
            Save Settings
          </Button>
        </div>
      </div>
    </Modal>
  );
}
