import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { purchaseOrderApi, vendorApi, inventoryApi } from '../../services/api';
import toast from 'react-hot-toast';

interface LineItem {
  partId: string;
  description: string;
  quantity: number;
  unitCost: number;
}

export default function PurchaseOrderFormPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [vendors, setVendors] = useState<any[]>([]);
  const [parts, setParts] = useState<any[]>([]);
  const [form, setForm] = useState({
    vendorId: '', title: '', notes: '',
  });
  const [items, setItems] = useState<LineItem[]>([
    { partId: '', description: '', quantity: 1, unitCost: 0 },
  ]);

  useEffect(() => {
    Promise.all([
      vendorApi.getAll({ limit: 100 }),
      inventoryApi.getAll({ limit: 200 }),
    ]).then(([vRes, pRes]) => {
      setVendors(vRes.data.data.data || []);
      setParts(pRes.data.data.data || []);
    }).catch(() => {});
  }, []);

  const addItem = () => {
    setItems([...items, { partId: '', description: '', quantity: 1, unitCost: 0 }]);
  };

  const removeItem = (idx: number) => {
    if (items.length === 1) return;
    setItems(items.filter((_, i) => i !== idx));
  };

  const updateItem = (idx: number, field: string, value: any) => {
    const newItems = [...items];
    (newItems[idx] as any)[field] = value;
    
    // Auto-fill description and unitCost when part is selected
    if (field === 'partId' && value) {
      const part = parts.find(p => p.id === parseInt(value));
      if (part) {
        newItems[idx].description = part.name;
        newItems[idx].unitCost = part.unitCost || 0;
      }
    }
    
    setItems(newItems);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        vendorId: parseInt(form.vendorId),
        title: form.title,
        notes: form.notes,
        requestedBy: 1, // Will be overridden by backend with actual user
        items: items.map(item => ({
          partId: item.partId ? parseInt(item.partId) : null,
          description: item.description,
          quantity: item.quantity,
          unitCost: item.unitCost,
        })),
      };
      await purchaseOrderApi.create(payload);
      toast.success('Purchase order created');
      navigate('/purchase-orders');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to create PO');
    } finally {
      setLoading(false);
    }
  };

  const totalAmount = items.reduce((sum, item) => sum + (item.quantity * item.unitCost), 0);

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">New Purchase Order</h1>
      <form onSubmit={handleSubmit} className="bg-white shadow rounded-lg p-6 space-y-6">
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
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-lg font-medium text-gray-900">Line Items</h2>
            <button type="button" onClick={addItem} className="rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-indigo-500">+ Add Item</button>
          </div>
          <div className="space-y-3">
            {items.map((item, idx) => (
              <div key={idx} className="flex gap-3 items-start p-3 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <select value={item.partId} onChange={(e) => updateItem(idx, 'partId', e.target.value)}
                    className="block w-full rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm">
                    <option value="">Select Part (optional)</option>
                    {parts.map((p: any) => <option key={p.id} value={p.id}>{p.name} ({p.partNumber})</option>)}
                  </select>
                </div>
                <div className="w-48">
                  <input type="text" placeholder="Description" value={item.description} onChange={(e) => updateItem(idx, 'description', e.target.value)}
                    className="block w-full rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm" />
                </div>
                <div className="w-24">
                  <input type="number" min="1" value={item.quantity} onChange={(e) => updateItem(idx, 'quantity', parseInt(e.target.value) || 0)}
                    className="block w-full rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm" />
                </div>
                <div className="w-28">
                  <input type="number" step="0.01" value={item.unitCost} onChange={(e) => updateItem(idx, 'unitCost', parseFloat(e.target.value) || 0)}
                    className="block w-full rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm" />
                </div>
                <div className="w-24 pt-1.5 text-sm text-gray-700">${(item.quantity * item.unitCost).toFixed(2)}</div>
                <button type="button" onClick={() => removeItem(idx)} className="text-red-500 hover:text-red-700 pt-1.5">✕</button>
              </div>
            ))}
          </div>
          <div className="text-right mt-3 text-lg font-semibold text-gray-900">
            Total: ${totalAmount.toFixed(2)}
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t">
          <button type="button" onClick={() => navigate('/purchase-orders')} className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50">Cancel</button>
          <button type="submit" disabled={loading} className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-50">
            {loading ? 'Creating...' : 'Create Purchase Order'}
          </button>
        </div>
      </form>
    </div>
  );
}
