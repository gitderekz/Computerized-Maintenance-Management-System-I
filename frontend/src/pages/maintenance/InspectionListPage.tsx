import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { inspectionApi } from '../../services/api';
import DataTable from '../../components/common/DataTable';
import { getStatusColor, getStatusLabel, formatDate } from '../../utils/helpers';

export default function InspectionListPage() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState<any>(null);
  const navigate = useNavigate();

  const loadData = async (page = 1) => {
    setLoading(true);
    try {
      const res = await inspectionApi.getAll({ page, limit: 20 });
      setData(res.data.data.data);
      setPagination(res.data.data.pagination);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { loadData(); }, []);

  const columns = [
    { key: 'title', label: 'Title' },
    { key: 'type', label: 'Type', render: (v: string) => getStatusLabel(v) },
    { key: 'asset', label: 'Asset', render: (_: any, row: any) => row.asset?.name || '-' },
    { key: 'status', label: 'Status', render: (v: string) => <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusColor(v)}`}>{getStatusLabel(v)}</span> },
    { key: 'result', label: 'Result', render: (v: string) => v ? <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusColor(v)}`}>{getStatusLabel(v)}</span> : '-' },
    { key: 'createdAt', label: 'Created', render: (v: string) => formatDate(v) },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Inspections</h1>
        <Link to="/inspections/new" className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500">+ New Inspection</Link>
      </div>
      <div className="bg-white shadow rounded-lg">
        <DataTable columns={columns} data={data} loading={loading} pagination={pagination} onPageChange={loadData} onRowClick={(row) => navigate(`/inspections/${row.id}`)} />
      </div>
    </div>
  );
}
