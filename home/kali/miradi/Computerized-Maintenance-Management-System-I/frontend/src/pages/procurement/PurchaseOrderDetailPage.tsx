import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { purchaseOrderApi } from '../../services/api';
import { getStatusColor, getStatusLabel, formatDate } from '../../utils/helpers';
import toast from 'react-hot-toast';

export default function PurchaseOrderDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [po, setPo] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { loadPO(); }, [id]);

  const loadPO = async () => {
    try {
      const res = await purchaseOrderApi.getById(parseInt(id!));
      setPo(res.data.data);
    } catch { toast.error('Failed to load purchase order'); }
    finally { setLoading(false); }
  };

  const handleStatusChange = async (action: string) => {
    try {
      if (action === 'submit') await purchaseOrderApi.submit(parseInt(id!));
      else if (action === 'approve') await purchaseOrderApi.approve(parseInt(id!));
      else if (action === 'receive') await purchaseOrderApi.receive(parseInt(id!));
      toast.success(`PO ${action}d`);
      loadPO();
    } catch (err: any) { toast.error(err.response?.data?.message || 'Failed'); }
  };

  const handleDelete = async () => {
    if (!confirm('Delete this purchase order?')) return;
    try {
      await purchaseOrderApi.delete(parseInt(id!));
      toast.success('PO deleted');
      navigate('/purchase-orders');
    } catch { toast.error('Failed to delete'); }
  };

  if (loading) return <div className="text-center py-12">Loading...</div>;
  if (!po) return <div className="text-center py-12">Not found</div>;

  const totalAmount = (po.items || []).reduce((sum: number, item: any) => 
    sum + (parseFloat(item.quantity || 0) * parseFloat(item.unitPrice || 0)), 0);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">{po.title}</h1>
          <p className="text-sm text-gray-500">{po.orderNumber}</p>
        </div>
        <div className="flex gap-3">
          {po.status === 'draft' && <button onClick={() => handleStatusChange('submit')} className="rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500">Submit</button>}
          {po.status === 'pending_approval' && <button onClick={() => handleStatusChange('approve')} className="rounded-md bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-500">Approve</button>}
          {po.status === 'ordered' && <button onClick={() => handleStatusChange('receive')} className="rounded-md bg-purple-600 px-4 py-2 text-sm font-semibold text-white hover:bg-purple-500">Receive</button>}
          <button onClick={handleDelete} className="rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-500">Delete</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white shadow rounded-lg p-6">
            <div className="mb-4">
              <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusColor(po.status)}`}>{getStatusLabel(po.status)}</span>
            </div>
            <dl className="grid grid-cols-2 gap-4">
              <div><dt className="text-sm text-gray-500">Vendor</dt><dd className="text-sm text-gray-900">{po.vendor?.company || '-'}</dd></div>
              <div><dt className="text-sm text-gray-500">Total Amount</dt><dd className="text-sm text-gray-900 font-medium">${parseFloat(po.totalAmount || totalAmount).toFixed(2)}</dd></div>
              <div><dt className="text-sm text-gray-500">Created</dt><dd className="text-sm text-gray-900">{formatDate(po.createdAt, 'time')}</dd></div>
              <div><dt className="text-sm text-gray-500">Requested By</dt><dd className="text-sm text-gray-900">{po.requester ? `${po.requester.firstName} ${po.requester.lastName}` : '-'}</dd></div>
            </dl>
            {po.notes && <div className="mt-4"><dt className="text-sm text-gray-500 mb-1">Notes</dt><dd className="text-sm text-gray-900">{po.notes}</dd></div>}
          </div>

          {po.items && po.items.length > 0 && (
            <div className="bg-white shadow rounded-lg p-6">
              <h2 className="text-lg font-medium text-gray-900 mb-4">Line Items</h2>
              <table className="min-w-full divide-y divide-gray-300">
                <thead><tr>
                  <th className="text-left text-sm font-semibold text-gray-900 pb-2">Description</th>
                  <th className="text-right text-sm font-semibold text-gray-900 pb-2">Qty</th>
                  <th className="text-right text-sm font-semibold text-gray-900 pb-2">Unit Price</th>
                  <th className="text-right text-sm font-semibold text-gray-900 pb-2">Total</th>
                </tr></thead>
                <tbody className="divide-y divide-gray-200">
                  {po.items.map((item: any) => (
                    <tr key={item.id}>
                      <td className="py-2 text-sm text-gray-900">{item.description}</td>
                      <td className="py-2 text-sm text-gray-700 text-right">{parseFloat(item.quantity || 0)}</td>
                      <td className="py-2 text-sm text-gray-700 text-right">${parseFloat(item.unitPrice || 0).toFixed(2)}</td>
                      <td className="py-2 text-sm text-gray-900 text-right">${(parseFloat(item.quantity || 0) * parseFloat(item.unitPrice || 0)).toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <td colSpan={3} className="pt-2 text-sm font-semibold text-gray-900 text-right">Total:</td>
                    <td className="pt-2 text-sm font-semibold text-gray-900 text-right">${totalAmount.toFixed(2)}</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Actions</h2>
            <div className="space-y-2">
              {po.status === 'draft' && <button onClick={() => handleStatusChange('submit')} className="block w-full text-center rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500">Submit for Approval</button>}
              {po.status === 'pending_approval' && <button onClick={() => handleStatusChange('approve')} className="block w-full text-center rounded-md bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-500">Approve</button>}
              {po.status === 'ordered' && <button onClick={() => handleStatusChange('receive')} className="block w-full text-center rounded-md bg-purple-600 px-4 py-2 text-sm font-semibold text-white hover:bg-purple-500">Receive Items</button>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
