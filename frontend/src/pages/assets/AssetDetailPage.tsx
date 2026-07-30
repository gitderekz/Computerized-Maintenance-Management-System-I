import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { assetApi } from '../../services/api';
import { Asset } from '../../types';
import { getStatusColor, getStatusLabel, formatDate } from '../../utils/helpers';
import toast from 'react-hot-toast';

export default function AssetDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [asset, setAsset] = useState<Asset | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { loadAsset(); }, [id]);

  const loadAsset = async () => {
    try {
      const res = await assetApi.getById(parseInt(id!));
      setAsset(res.data.data);
    } catch {
      toast.error('Failed to load asset');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this asset?')) return;
    try {
      await assetApi.delete(parseInt(id!));
      toast.success('Asset deleted');
      navigate('/assets');
    } catch {
      toast.error('Failed to delete asset');
    }
  };

  if (loading) return <div className="text-center py-12">Loading...</div>;
  if (!asset) return <div className="text-center py-12">Asset not found</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">{asset.name}</h1>
          <p className="text-sm text-gray-500">{asset.assetTag}</p>
        </div>
        <div className="flex gap-3">
          <Link to={`/assets/${id}/edit`} className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500">Edit</Link>
          <button onClick={handleDelete} className="rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-500">Delete</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Details</h2>
            <dl className="grid grid-cols-2 gap-4">
              <div><dt className="text-sm text-gray-500">Status</dt><dd><span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusColor(asset.status)}`}>{getStatusLabel(asset.status)}</span></dd></div>
              <div><dt className="text-sm text-gray-500">Criticality</dt><dd><span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusColor(asset.criticality)}`}>{getStatusLabel(asset.criticality)}</span></dd></div>
              <div><dt className="text-sm text-gray-500">Category</dt><dd className="text-sm text-gray-900">{asset.category || '-'}</dd></div>
              <div><dt className="text-sm text-gray-500">Manufacturer</dt><dd className="text-sm text-gray-900">{asset.manufacturer || '-'}</dd></div>
              <div><dt className="text-sm text-gray-500">Model</dt><dd className="text-sm text-gray-900">{asset.model || '-'}</dd></div>
              <div><dt className="text-sm text-gray-500">Serial Number</dt><dd className="text-sm text-gray-900">{asset.serialNumber || '-'}</dd></div>
              <div><dt className="text-sm text-gray-500">Location</dt><dd className="text-sm text-gray-900">{asset.location?.name || '-'}</dd></div>
              <div><dt className="text-sm text-gray-500">Created</dt><dd className="text-sm text-gray-900">{formatDate(asset.createdAt)}</dd></div>
            </dl>
            {asset.description && <div className="mt-4"><dt className="text-sm text-gray-500 mb-1">Description</dt><dd className="text-sm text-gray-900">{asset.description}</dd></div>}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h2>
            <div className="space-y-2">
              <Link to={`/work-orders/new?assetId=${asset.id}`} className="block w-full text-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500">Create Work Order</Link>
              <Link to={`/maintenance-requests/new?assetId=${asset.id}`} className="block w-full text-center rounded-md bg-purple-600 px-4 py-2 text-sm font-semibold text-white hover:bg-purple-500">Create Request</Link>
              <Link to={`/inspections/new?assetId=${asset.id}`} className="block w-full text-center rounded-md bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-500">Create Inspection</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
