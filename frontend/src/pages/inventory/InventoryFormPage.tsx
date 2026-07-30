import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { inventoryApi } from '../../services/api';
import toast from 'react-hot-toast';

export default function InventoryFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '', partNumber: '', description: '', category: '',
    manufacturer: '', unit: 'piece', quantity: 0, minimumStock: 0,
    maximumStock: 0, reorderLevel: 0, unitCost: 0, storageLocation: '',
  });

  useEffect(() => {
    if (isEdit) {
      inventoryApi.getById(parseInt(id!)).then(r => {
        const p = r.data.data;
        setForm({
          name: p.name, partNumber: p.partNumber, description: p.description || '',
          category: p.category || '', manufacturer: p.manufacturer || '',
          unit: p.unit || 'piece', quantity: parseFloat(p.quantity || 0),
          minimumStock: parseFloat(p.minimumStock || 0), maximumStock: parseFloat(p.maximumStock || 0),
          reorderLevel: parseFloat(p.reorderLevel || 0), unitCost: parseFloat(p.unitCost || 0),
          storageLocation: p.storageLocation || '',
        });
      }).catch(() => toast.error('Failed to load part'));
    }
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isEdit) {
        await inventoryApi.update(parseInt(id!), form);
        toast.success('Part updated');
      } else {
        await inventoryApi.create(form);
        toast.success('Part created');
      }
      navigate('/inventory');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to save');
    } finally { setLoading(false); }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">{isEdit ? 'Edit Part' : 'New Part'}</h1>
      <form onSubmit={handleSubmit} className="bg-white shadow rounded-lg p-6 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div><label className="block text-sm font-medium text-gray-700">Name *</label>
            <input type="text" required value={form.name} onChange={(e) => setForm({...form, name: e.target.value})}
              className="mt-1 block w-full rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm" /></div>
          <div><label className="block text-sm font-medium text-gray-700">Part Number *</label>
            <input type="text" required value={form.partNumber} onChange={(e) => setForm({...form, partNumber: e.target.value})}
              className="mt-1 block w-full rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm" /></div>
          <div><label className="block text-sm font-medium text-gray-700">Quantity</label>
            <input type="number" value={form.quantity} onChange={(e) => setForm({...form, quantity: parseInt(e.target.value) || 0})}
              className="mt-1 block w-full rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm" /></div>
          <div><label className="block text-sm font-medium text-gray-700">Unit Cost</label>
            <input type="number" step="0.01" value={form.unitCost} onChange={(e) => setForm({...form, unitCost: parseFloat(e.target.value) || 0})}
              className="mt-1 block w-full rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm" /></div>
          <div><label className="block text-sm font-medium text-gray-700">Min Stock</label>
            <input type="number" value={form.minimumStock} onChange={(e) => setForm({...form, minimumStock: parseInt(e.target.value) || 0})}
              className="mt-1 block w-full rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm" /></div>
          <div><label className="block text-sm font-medium text-gray-700">Storage Location</label>
            <input type="text" value={form.storageLocation} onChange={(e) => setForm({...form, storageLocation: e.target.value})}
              className="mt-1 block w-full rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm" /></div>
        </div>
        <div className="flex justify-end gap-3 pt-4">
          <button type="button" onClick={() => navigate('/inventory')} className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50">Cancel</button>
          <button type="submit" disabled={loading} className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-50">{loading ? 'Saving...' : (isEdit ? 'Update' : 'Create')}</button>
        </div>
      </form>
    </div>
  );
}
