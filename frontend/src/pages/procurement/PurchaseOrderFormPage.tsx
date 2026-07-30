import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { purchaseOrderApi, vendorApi, inventoryApi } from '../../services/api';
import toast from 'react-hot-toast';

export default function PurchaseOrderFormPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [vendors, setVendors] = useState<any[]>([]);
  const [parts, setParts] = useState<any[]>([]);
  const [form, setForm] = useState({
    vendorId: '', title: '', notes: '',
  });
  const [items, setItems] = useState<any[]>([{ partId: '', description: '', quantity: 1, unitPrice: 0 }]);

  useEffect(() => {
    Promise.all([
      vendorApi.getAll({ limit: 200 }),
      inventoryApi.getAll({ limit: 200 }),
    ]).then(([vRes, pRes]) => {
      setVendors(vRes.data.data.data || []);
      setParts(pRes.data.data.data || []);
    }).catch(() => {});
  }, []);

  const addItem = () => {
    setItems([...items, { partId: '', description: '', quantity: 1, unitPrice: 0 }]);
  };

  const removeItem = (idx: number) => {
    setItems(items.filter((_, i) => i !== idx));
  };

  const updateItem = (idx: number, field: string, value: any) => {
    const newItems = [...items];
    newItems[idx][field] = value;
    if (field === 'partId' && value) {
      const part = parts.find(p => p.id === parseInt(value));
      if (part) {
        newItems[idx].description = part.name;
        newItems[idx].unitPrice = parseFloat(part.unitCost || 0);
      }
    }
    setItems(newItems);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await purchaseOrderApi.create({
        vendorId: parseInt(form.vendorId),
        title: form.title,
        notes: form.notes,
        items: items.map(item => ({
          partId: item.partId ? parseInt(item.partId) : null,
          description: item.description,
          quantity: parseInt(item.quantity),
          unitPrice: parseFloat(item.unitPrice),
        })),
      });
      toast.success('Purchase order created');
      navigate('/purchase-orders');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to create');
    } finally { setLoading(false); }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">New Purchase Order</h1>
      <form onSubmit={handleSubmit} className="bg-white shadow rounded-lg p-6 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Vendor *</label>
            <select required value={form.vendorId} onChange={(e) => setForm({...form, vendorId: e.target.value})}
              className="mt-1 block w-full rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm">
              <option value="">Select Vendor</option>
              {vendors.map((v: any) => <option key={v.id} value={v.id}>{v.company}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Title *</label>
            <input type="text" required value={form.title} onChange={(e) => setForm({...form, title: e.target.value})}
              className="mt-1 block w-full rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm" />
          </div>
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700">Notes</label>
            <textarea value={form.notes} onChange={(e) => setForm({...form, notes: e.target.value})} rows={2}
              className="mt-1 block w-full rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm" />
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-sm font-medium text-gray-700">Line Items</h2>
            <button type="button" onClick={addItem} className="text-sm text-indigo-600 hover:text-indigo-500">+ Add Item</button>
          </div>
          {items.map((item, idx) => (
            <div key={idx} className="grid grid-cols-5 gap-2 mb-2 items-end">
              <div className="col-span-2">
                <label className="block text-xs text-gray-500">Part</label>
                <select value={item.partId} onChange={(e) => updateItem(idx, 'partId', e.target.value)}
                  className="mt-1 block w-full rounded-md border-0 px-2 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm">
                  <option value="">Custom</option>
                  {parts.map((p: any) => <option key={p.id} value={p.id}>{p.name} ({p.partNumber})</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs text-gray-500">Description</label>
                <input type="text" value={item.description} onChange={(e) => updateItem(idx, 'description', e.target.value)}
                  className="mt-1 block w-full rounded-md border-0 px-2 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm" />
              </div>
              <div>
                <label className="block text-xs text-gray-500">Qty</label>
                <input type="number" min="1" value={item.quantity} onChange={(e) => updateItem(idx, 'quantity', e.target.value)}
                  className="mt-1 block w-full rounded-md border-0 px-2 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm" />
              </div>
              <div className="flex gap-1">
                <div className="flex-1">
                  <label className="block text-xs text-gray-500">Price</label>
                  <input type="number" step="0.01" value={item.unitPrice} onChange={(e) => updateItem(idx, 'unitPrice', e.target.value)}
                    className="mt-1 block w-full rounded-md border-0 px-2 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm" />
                </div>
                {items.length > 1 && (
                  <button type="button" onClick={() => removeItem(idx)} className="mt-1 text-red-500 hover:text-red-700 text-lg">×</button>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <button type="button" onClick={() => navigate('/purchase-orders')} className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50">Cancel</button>
          <button type="submit" disabled={loading} className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-50">{loading ? 'Saving...' : 'Create PO'}</button>
        </div>
      </form>
    </div>
  );
}
