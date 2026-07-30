import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { preventiveScheduleApi } from '../../services/api';
import DataTable from '../../components/common/DataTable';
import { getStatusColor, getStatusLabel, formatDate } from '../../utils/helpers';

export default function PreventiveScheduleListPage() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState<any>(null);
  const navigate = useNavigate();

  const loadData = async (page = 1) => {
    setLoading(true);
    try {
      const res = await preventiveScheduleApi.getAll({ page, limit: 20 });
      setData(res.data.data.data);
      setPagination(res.data.data.pagination);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { loadData(); }, []);

  const columns = [
    { key: 'title', label: 'Title' },
    { key: 'frequencyType', label: 'Frequency', render: (v: string) => getStatusLabel(v) },
    { key: 'asset', label: 'Asset', render: (_: any, row: any) => row.asset?.name || '-' },
    { key: 'priority', label: 'Priority', render: (v: string) => <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusColor(v)}`}>{getStatusLabel(v)}</span> },
    { key: 'status', label: 'Status', render: (v: string) => <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusColor(v)}`}>{getStatusLabel(v)}</span> },
    { key: 'nextDueDate', label: 'Next Due', render: (v: string) => v ? formatDate(v) : '-' },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Preventive Maintenance</h1>
        <div className="flex gap-3">
          <Link to="/preventive-schedules/due" className="rounded-md bg-orange-600 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-500">Due Soon</Link>
          <Link to="/preventive-schedules/new" className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500">+ New Schedule</Link>
        </div>
      </div>
      <div className="bg-white shadow rounded-lg">
        <DataTable columns={columns} data={data} loading={loading} pagination={pagination} onPageChange={loadData} onRowClick={(row) => navigate(`/preventive-schedules/${row.id}`)} />
      </div>
    </div>
  );
}
