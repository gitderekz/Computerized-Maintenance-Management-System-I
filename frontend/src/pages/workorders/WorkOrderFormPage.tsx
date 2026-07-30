import { useState, useEffect } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { workOrderApi, assetApi, userApi } from '../../services/api';
import toast from 'react-hot-toast';

export default function WorkOrderFormPage() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const isEdit = !!id;
  const [loading, setLoading] = useState(false);
  const [assets, setAssets] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [form, setForm] = useState({
    title: '', description: '', assetId: searchParams.get('assetId') || '',
    assignedTo: '', priority: 'medium', maintenanceType: 'corrective',
  });

  useEffect(() => {
    loadOptions();
    if (isEdit) loadWorkOrder();
  }, [id]);

  const loadOptions = async () => {
    try {
      const [assetRes, userRes] = await Promise.all([
        assetApi.getAll({ limit: 200 }),
        userApi.getAll({ limit: 200 }),
      ]);
      setAssets(assetRes.data.data.data || []);
      setUsers(userRes.data.data.data || []);
    } catch { /* ignore */ }
  };

  const loadWorkOrder = async () => {
    try {
      const res = await workOrderApi.getById(parseInt(id!));
      const wo = res.data.data;
      setForm({
        title: wo.title, description: wo.description || '',
        assetId: wo.assetId?.toString() || '', assignedTo: wo.assignedTo?.toString() || '',
        priority: wo.priority, maintenanceType: wo.maintenanceType,
      });
    } catch { toast.error('Failed to load work order'); }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = {
        ...form,
        assetId: form.assetId ? parseInt(form.assetId) : null,
        assignedTo: form.assignedTo ? parseInt(form.assignedTo) : null,
      };
      if (isEdit) {
        await workOrderApi.update(parseInt(id!), data);
        toast.success('Work order updated');
      } else {
        await workOrderApi.create(data);
        toast.success('Work order created');
      }
      navigate('/work-orders');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to save');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">{isEdit ? 'Edit Work Order' : 'New Work Order'}</h1>
      <form onSubmit={handleSubmit} className="bg-white shadow rounded-lg p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Title *</label>
          <input type="text" required value={form.title} onChange={(e) => setForm({...form, title: e.target.value})}
            className="mt-1 block w-full rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Description</label>
          <textarea value={form.description} onChange={(e) => setForm({...form, description: e.target.value})} rows={3}
            className="mt-1 block w-full rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Asset</label>
            <select value={form.assetId} onChange={(e) => setForm({...form, assetId: e.target.value})}
              className="mt-1 block w-full rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm">
              <option value="">Select Asset</option>
              {assets.map((a: any) => <option key={a.id} value={a.id}>{a.name} ({a.assetTag})</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Assign To</label>
            <select value={form.assignedTo} onChange={(e) => setForm({...form, assignedTo: e.target.value})}
              className="mt-1 block w-full rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm">
              <option value="">Unassigned</option>
              {users.map((u: any) => <option key={u.id} value={u.id}>{u.firstName} {u.lastName}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Priority</label>
            <select value={form.priority} onChange={(e) => setForm({...form, priority: e.target.value})}
              className="mt-1 block w-full rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm">
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="emergency">Emergency</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Maintenance Type</label>
            <select value={form.maintenanceType} onChange={(e) => setForm({...form, maintenanceType: e.target.value})}
              className="mt-1 block w-full rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm">
              <option value="corrective">Corrective</option>
              <option value="preventive">Preventive</option>
              <option value="predictive">Predictive</option>
              <option value="emergency">Emergency</option>
              <option value="improvement">Improvement</option>
            </select>
          </div>
        </div>
        <div className="flex justify-end gap-3 pt-4">
          <button type="button" onClick={() => navigate('/work-orders')} className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50">Cancel</button>
          <button type="submit" disabled={loading} className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-50">{loading ? 'Saving...' : (isEdit ? 'Update' : 'Create')}</button>
        </div>
      </form>
    </div>
  );
}
