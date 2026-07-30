import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { inspectionApi, assetApi } from '../../services/api';
import toast from 'react-hot-toast';

export default function InspectionFormPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [assets, setAssets] = useState<any[]>([]);
  const [form, setForm] = useState({
    title: '', assetId: searchParams.get('assetId') || '', type: 'scheduled',
  });

  useEffect(() => {
    assetApi.getAll({ limit: 200 }).then(r => setAssets(r.data.data.data || [])).catch(() => {});
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await inspectionApi.create({
        ...form,
        assetId: parseInt(form.assetId),
      });
      toast.success('Inspection created');
      navigate('/inspections');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to create');
    } finally { setLoading(false); }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">New Inspection</h1>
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
          <div><label className="block text-sm font-medium text-gray-700">Type</label>
            <select value={form.type} onChange={(e) => setForm({...form, type: e.target.value})}
              className="mt-1 block w-full rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm">
              <option value="scheduled">Scheduled</option>
              <option value="ad_hoc">Ad-hoc</option>
              <option value="safety">Safety</option>
              <option value="equipment">Equipment</option>
              <option value="facility">Facility</option>
            </select></div>
        </div>
        <div className="flex justify-end gap-3 pt-4">
          <button type="button" onClick={() => navigate('/inspections')} className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50">Cancel</button>
          <button type="submit" disabled={loading} className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-50">{loading ? 'Saving...' : 'Create'}</button>
        </div>
      </form>
    </div>
  );
}
