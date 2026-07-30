import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { assetApi, locationApi } from '../../services/api';
import toast from 'react-hot-toast';
import { Location } from '../../types';

export default function AssetFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;
  const [loading, setLoading] = useState(false);
  const [locations, setLocations] = useState<Location[]>([]);
  const [form, setForm] = useState({
    name: '', assetTag: '', description: '', category: '', subcategory: '',
    manufacturer: '', model: '', serialNumber: '', status: 'operational',
    criticality: 'medium', locationId: '', purchaseCost: 0,
  });

  useEffect(() => {
    loadLocations();
    if (isEdit) loadAsset();
  }, [id]);

  const loadLocations = async () => {
    try {
      const res = await locationApi.getAll({ limit: 100 });
      setLocations(res.data.data.data || []);
    } catch { /* ignore */ }
  };

  const loadAsset = async () => {
    try {
      const res = await assetApi.getById(parseInt(id!));
      const asset = res.data.data;
      setForm({
        name: asset.name, assetTag: asset.assetTag, description: asset.description || '',
        category: asset.category || '', subcategory: asset.subcategory || '',
        manufacturer: asset.manufacturer || '', model: asset.model || '',
        serialNumber: asset.serialNumber || '', status: asset.status,
        criticality: asset.criticality, locationId: asset.locationId?.toString() || '',
        purchaseCost: asset.purchaseCost || 0,
      });
    } catch { toast.error('Failed to load asset'); }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = { ...form, locationId: form.locationId ? parseInt(form.locationId) : null };
      if (isEdit) {
        await assetApi.update(parseInt(id!), data);
        toast.success('Asset updated');
      } else {
        await assetApi.create(data);
        toast.success('Asset created');
      }
      navigate('/assets');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to save asset');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">{isEdit ? 'Edit Asset' : 'New Asset'}</h1>
      <form onSubmit={handleSubmit} className="bg-white shadow rounded-lg p-6 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Name *</label>
            <input type="text" required value={form.name} onChange={(e) => setForm({...form, name: e.target.value})}
              className="mt-1 block w-full rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Asset Tag *</label>
            <input type="text" required value={form.assetTag} onChange={(e) => setForm({...form, assetTag: e.target.value})}
              className="mt-1 block w-full rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm" />
          </div>
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <textarea value={form.description} onChange={(e) => setForm({...form, description: e.target.value})} rows={3}
              className="mt-1 block w-full rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Category</label>
            <input type="text" value={form.category} onChange={(e) => setForm({...form, category: e.target.value})}
              className="mt-1 block w-full rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Manufacturer</label>
            <input type="text" value={form.manufacturer} onChange={(e) => setForm({...form, manufacturer: e.target.value})}
              className="mt-1 block w-full rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Model</label>
            <input type="text" value={form.model} onChange={(e) => setForm({...form, model: e.target.value})}
              className="mt-1 block w-full rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Serial Number</label>
            <input type="text" value={form.serialNumber} onChange={(e) => setForm({...form, serialNumber: e.target.value})}
              className="mt-1 block w-full rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Status</label>
            <select value={form.status} onChange={(e) => setForm({...form, status: e.target.value})}
              className="mt-1 block w-full rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm">
              <option value="operational">Operational</option>
              <option value="under_maintenance">Under Maintenance</option>
              <option value="out_of_service">Out of Service</option>
              <option value="retired">Retired</option>
              <option value="disposed">Disposed</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Criticality</label>
            <select value={form.criticality} onChange={(e) => setForm({...form, criticality: e.target.value})}
              className="mt-1 block w-full rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm">
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Location</label>
            <select value={form.locationId} onChange={(e) => setForm({...form, locationId: e.target.value})}
              className="mt-1 block w-full rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm">
              <option value="">No Location</option>
              {locations.map((loc) => <option key={loc.id} value={loc.id}>{loc.name}</option>)}
            </select>
          </div>
        </div>
        <div className="flex justify-end gap-3 pt-4">
          <button type="button" onClick={() => navigate('/assets')} className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50">Cancel</button>
          <button type="submit" disabled={loading} className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-50">
            {loading ? 'Saving...' : (isEdit ? 'Update' : 'Create')}
          </button>
        </div>
      </form>
    </div>
  );
}
