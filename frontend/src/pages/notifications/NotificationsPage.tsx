import { useState, useEffect } from 'react';
import { notificationApi } from '../../services/api';
import { formatDate } from '../../utils/helpers';
import toast from 'react-hot-toast';

export default function NotificationsPage() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    try {
      const res = await notificationApi.getAll({ limit: 50 });
      setData(res.data.data.data || []);
    } catch { /* ignore */ }
    finally { setLoading(false); }
  };

  const handleMarkRead = async (id: number) => {
    try {
      await notificationApi.markAsRead(id);
      setData(data.map(n => n.id === id ? { ...n, isRead: true } : n));
    } catch { toast.error('Failed to mark as read'); }
  };

  const handleMarkAllRead = async () => {
    try {
      await notificationApi.markAllAsRead();
      setData(data.map(n => ({ ...n, isRead: true })));
      toast.success('All marked as read');
    } catch { toast.error('Failed'); }
  };

  if (loading) return <div className="text-center py-12">Loading...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Notifications</h1>
        <button onClick={handleMarkAllRead} className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500">Mark All Read</button>
      </div>
      <div className="bg-white shadow rounded-lg overflow-hidden">
        {data.length === 0 ? (
          <p className="text-center py-8 text-gray-500">No notifications</p>
        ) : (
          <ul className="divide-y divide-gray-200">
            {data.map((n: any) => (
              <li key={n.id} className={`px-4 py-4 ${!n.isRead ? 'bg-indigo-50' : ''}`}>
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{n.title}</p>
                    <p className="text-sm text-gray-500 mt-1">{n.message}</p>
                    <p className="text-xs text-gray-400 mt-1">{formatDate(n.createdAt, 'time')}</p>
                  </div>
                  {!n.isRead && (
                    <button onClick={() => handleMarkRead(n.id)} className="text-xs text-indigo-600 hover:text-indigo-500">Mark read</button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
