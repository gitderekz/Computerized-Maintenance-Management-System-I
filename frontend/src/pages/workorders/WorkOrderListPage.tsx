import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { workOrderApi } from '../../services/api';
import DataTable from '../../components/common/DataTable';
import { getStatusColor, getStatusLabel, getPriorityColor, formatDate } from '../../utils/helpers';

export default function WorkOrderListPage() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState<any>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const navigate = useNavigate();

  const loadData = async (page = 1) => {
    setLoading(true);
    try {
      const params: any = { page, limit: 20, search };
      if (statusFilter) params.status = statusFilter;
      const res = await workOrderApi.getAll(params);
      setData(res.data.data.data);
      setPagination(res.data.data.pagination);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadData(); }, [search, statusFilter]);

  const columns = [
    { key: 'workOrderNumber', label: 'WO#' },
    { key: 'title', label: 'Title' },
    { key: 'priority', label: 'Priority', render: (v: string) => <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getPriorityColor(v)}`}>{getStatusLabel(v)}</span> },
    { key: 'status', label: 'Status', render: (v: string) => <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusColor(v)}`}>{getStatusLabel(v)}</span> },
    { key: 'asset', label: 'Asset', render: (_: any, row: any) => row.asset?.name || '-' },
    { key: 'assignee', label: 'Assigned To', render: (_: any, row: any) => row.assignee ? `${row.assignee.firstName} ${row.assignee.lastName}` : '-' },
    { key: 'createdAt', label: 'Created', render: (v: string) => formatDate(v) },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Work Orders</h1>
        <Link to="/work-orders/new" className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500">+ New Work Order</Link>
      </div>
      <div className="flex gap-4 mb-4">
        <input type="text" placeholder="Search work orders..." value={search} onChange={(e) => setSearch(e.target.value)}
          className="block w-full max-w-xs rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-indigo-600 sm:text-sm" />
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm">
          <option value="">All Status</option>
          <option value="draft">Draft</option>
          <option value="in_progress">In Progress</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>
      <div className="bg-white shadow rounded-lg">
        <DataTable columns={columns} data={data} loading={loading} pagination={pagination} onPageChange={loadData} onRowClick={(row) => navigate(`/work-orders/${row.id}`)} />
      </div>
    </div>
  );
}
