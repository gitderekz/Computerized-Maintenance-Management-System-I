import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { locationApi } from '../../services/api';
import toast from 'react-hot-toast';

export default function LocationFormPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', code: '', type: 'building', status: 'active' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await locationApi.create(form);
      toast.success('Location created');
      navigate('/locations');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to create');
    } finally { setLoading(false); }
  };

  return (
    <div className="max-w-lg mx-auto">
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">New Location</h1>
      <form onSubmit={handleSubmit} className="bg-white shadow rounded-lg p-6 space-y-4">
        <div><label className="block text-sm font-medium text-gray-700">Name *</label>
          <input type="text" required value={form.name} onChange={(e) => setForm({...form, name: e.target.value})}
            className="mt-1 block w-full rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm" /></div>
        <div><label className="block text-sm font-medium text-gray-700">Code *</label>
          <input type="text" required value={form.code} onChange={(e) => setForm({...form, code: e.target.value})}
            className="mt-1 block w-full rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm" /></div>
        <div className="grid grid-cols-2 gap-4">
          <div><label className="block text-sm font-medium text-gray-700">Type</label>
            <select value={form.type} onChange={(e) => setForm({...form, type: e.target.value})}
              className="mt-1 block w-full rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm">
              <option value="building">Building</option>
              <option value="floor">Floor</option>
              <option value="room">Room</option>
              <option value="site">Site</option>
              <option value="area">Area</option>
              <option value="site">Site</option>
              <option value="other">Other</option>
            </select></div>
          <div><label className="block text-sm font-medium text-gray-700">Status</label>
            <select value={form.status} onChange={(e) => setForm({...form, status: e.target.value})}
              className="mt-1 block w-full rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm">
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select></div>
        </div>
        <div className="flex justify-end gap-3 pt-4">
          <button type="button" onClick={() => navigate('/locations')} className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50">Cancel</button>
          <button type="submit" disabled={loading} className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-50">{loading ? 'Saving...' : 'Create'}</button>
        </div>
      </form>
    </div>
  );
}
