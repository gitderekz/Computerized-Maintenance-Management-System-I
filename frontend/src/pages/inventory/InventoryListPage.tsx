import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { inventoryApi } from '../../services/api';
import DataTable from '../../components/common/DataTable';
import { getStatusColor, getStatusLabel } from '../../utils/helpers';

export default function InventoryListPage() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState<any>(null);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const loadData = async (page = 1) => {
    setLoading(true);
    try {
      const res = await inventoryApi.getAll({ page, limit: 20, search });
      setData(res.data.data.data);
      setPagination(res.data.data.pagination);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { loadData(); }, [search]);

  const columns = [
    { key: 'partNumber', label: 'Part #' },
    { key: 'name', label: 'Name' },
    { key: 'quantity', label: 'Qty', render: (v: any, row: any) => {
      const qty = parseFloat(v || 0);
      const minStock = parseFloat(row.minimumStock || 0);
      const isLow = qty <= minStock;
      return <span className={isLow ? 'text-red-600 font-medium' : ''}>{qty}</span>;
    }},
    { key: 'minimumStock', label: 'Min Stock' },
    { key: 'unitCost', label: 'Unit Cost', render: (v: any) => `$${parseFloat(v || 0).toFixed(2)}` },
    { key: 'storageLocation', label: 'Location', render: (v: string) => v || '-' },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Inventory</h1>
        <div className="flex gap-3">
          <Link to="/inventory/low-stock" className="rounded-md bg-orange-600 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-500">Low Stock</Link>
          <Link to="/inventory/new" className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500">+ New Part</Link>
        </div>
      </div>
      <input type="text" placeholder="Search parts..." value={search} onChange={(e) => setSearch(e.target.value)}
        className="block w-full max-w-xs mb-4 rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm" />
      <div className="bg-white shadow rounded-lg">
        <DataTable columns={columns} data={data} loading={loading} pagination={pagination} onPageChange={loadData} onRowClick={(row) => navigate(`/inventory/${row.id}`)} />
      </div>
    </div>
  );
}
