import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { maintenanceRequestApi } from '../../services/api';
import DataTable from '../../components/common/DataTable';
import { getStatusColor, getStatusLabel, getPriorityColor, formatDate } from '../../utils/helpers';

export default function MaintenanceRequestListPage() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState<any>(null);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const loadData = async (page = 1) => {
    setLoading(true);
    try {
      const res = await maintenanceRequestApi.getAll({ page, limit: 20, search });
      setData(res.data.data.data);
      setPagination(res.data.data.pagination);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { loadData(); }, [search]);

  const columns = [
    { key: 'requestNumber', label: 'Request #' },
    { key: 'title', label: 'Title' },
    { key: 'priority', label: 'Priority', render: (v: string) => <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getPriorityColor(v)}`}>{getStatusLabel(v)}</span> },
    { key: 'status', label: 'Status', render: (v: string) => <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusColor(v)}`}>{getStatusLabel(v)}</span> },
    { key: 'asset', label: 'Asset', render: (_: any, row: any) => row.asset?.name || '-' },
    { key: 'createdAt', label: 'Created', render: (v: string) => formatDate(v) },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Maintenance Requests</h1>
        <Link to="/maintenance-requests/new" className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500">+ New Request</Link>
      </div>
      <input type="text" placeholder="Search requests..." value={search} onChange={(e) => setSearch(e.target.value)}
        className="block w-full max-w-xs mb-4 rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm" />
      <div className="bg-white shadow rounded-lg">
        <DataTable columns={columns} data={data} loading={loading} pagination={pagination} onPageChange={loadData} onRowClick={(row) => navigate(`/maintenance-requests/${row.id}`)} />
      </div>
    </div>
  );
}
