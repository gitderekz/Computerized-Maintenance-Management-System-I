import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { assetApi } from '../../services/api';
import { Asset } from '../../types';
import DataTable from '../../components/common/DataTable';
import { getStatusColor, getStatusLabel, formatDate } from '../../utils/helpers';

export default function AssetListPage() {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState<any>(null);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const loadAssets = async (page = 1) => {
    setLoading(true);
    try {
      const res = await assetApi.getAll({ page, limit: 20, search });
      setAssets(res.data.data.data);
      setPagination(res.data.data.pagination);
    } catch (err) {
      console.error('Failed to load assets', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadAssets(); }, [search]);

  const columns = [
    { key: 'assetTag', label: 'Asset Tag' },
    { key: 'name', label: 'Name' },
    { key: 'category', label: 'Category', render: (v: string) => v || '-' },
    { key: 'status', label: 'Status', render: (v: string) => <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusColor(v)}`}>{getStatusLabel(v)}</span> },
    { key: 'location', label: 'Location', render: (_: any, row: Asset) => row.location?.name || '-' },
    { key: 'createdAt', label: 'Created', render: (v: string) => formatDate(v) },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Assets</h1>
        <Link to="/assets/new" className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500">
          + New Asset
        </Link>
      </div>
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search assets..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="block w-full rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-indigo-600 sm:text-sm"
        />
      </div>
      <div className="bg-white shadow rounded-lg">
        <DataTable
          columns={columns}
          data={assets}
          loading={loading}
          pagination={pagination}
          onPageChange={loadAssets}
          onRowClick={(row) => navigate(`/assets/${row.id}`)}
        />
      </div>
    </div>
  );
}
