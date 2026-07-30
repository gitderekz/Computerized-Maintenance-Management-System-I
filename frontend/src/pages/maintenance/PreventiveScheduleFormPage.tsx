import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { preventiveScheduleApi, assetApi } from '../../services/api';
import toast from 'react-hot-toast';

export default function PreventiveScheduleFormPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [assets, setAssets] = useState<any[]>([]);
  const [form, setForm] = useState({
    title: '', assetId: '', frequencyType: 'monthly', priority: 'medium',
    nextDueDate: '', description: '',
  });

  useEffect(() => {
    assetApi.getAll({ limit: 200 }).then(r => setAssets(r.data.data.data || [])).catch(() => {});
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await preventiveScheduleApi.create({
        ...form,
        assetId: parseInt(form.assetId),
        nextDueDate: form.nextDueDate ? new Date(form.nextDueDate) : null,
      });
      toast.success('Schedule created');
      navigate('/preventive-schedules');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to create');
    } finally { setLoading(false); }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">New Preventive Schedule</h1>
      <form onSubmit={handleSubmit} className="bg-white shadow rounded-lg p-6 space-y-4">
        <div><label className="block text-sm font-medium text-gray-700">Title *</label>
          <input type="text" required value={form.title} onChange={(e) => setForm({...form, title: e.target.value})}
            className="mt-1 block w-full rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm" /></div>
        <div className="grid grid-cols-2 gap-4">
          <div><label className="block text-sm font-medium text-gray-700">Asset *</label>
            <select required value={form.assetId} onChange={(e) => setForm({...form, assetId: e.target.value})}
              className="mt-1 block w-full rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm">
              <option value="">Select Asset</option>
              {assets.map((a: any) => <option key={a.id} value={a.id}>{a.name}</option>)}
            </select></div>
          <div><label className="block text-sm font-medium text-gray-700">Frequency *</label>
            <select required value={form.frequencyType} onChange={(e) => setForm({...form, frequencyType: e.target.value})}
              className="mt-1 block w-full rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm">
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
              <option value="quarterly">Quarterly</option>
              <option value="semi_annually">Semi-Annually</option>
              <option value="annually">Annually</option>
            </select></div>
          <div><label className="block text-sm font-medium text-gray-700">Next Due Date</label>
            <input type="date" value={form.nextDueDate} onChange={(e) => setForm({...form, nextDueDate: e.target.value})}
              className="mt-1 block w-full rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm" /></div>
          <div><label className="block text-sm font-medium text-gray-700">Priority</label>
            <select value={form.priority} onChange={(e) => setForm({...form, priority: e.target.value})}
              className="mt-1 block w-full rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm">
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select></div>
        </div>
        <div className="flex justify-end gap-3 pt-4">
          <button type="button" onClick={() => navigate('/preventive-schedules')} className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50">Cancel</button>
          <button type="submit" disabled={loading} className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-50">{loading ? 'Saving...' : 'Create'}</button>
        </div>
      </form>
    </div>
  );
}
