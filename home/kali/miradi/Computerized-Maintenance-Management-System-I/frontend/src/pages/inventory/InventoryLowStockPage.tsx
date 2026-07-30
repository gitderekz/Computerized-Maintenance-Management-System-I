import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { inventoryApi } from '../../services/api';
import DataTable from '../../components/common/DataTable';
import { formatDate } from '../../utils/helpers';

export default function InventoryLowStockPage() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    inventoryApi.getLowStock().then(r => {
      setData(r.data.data || []);
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const columns = [
    { key: 'partNumber', label: 'Part #' },
    { key: 'name', label: 'Name' },
    { key: 'quantity', label: 'Qty', render: (v: any) => <span className="text-red-600 font-medium">{parseFloat(v || 0)}</span> },
    { key: 'minimumStock', label: 'Min Stock' },
    { key: 'unitCost', label: 'Unit Cost', render: (v: any) => `$${parseFloat(v || 0).toFixed(2)}` },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Low Stock Items</h1>
        <Link to="/inventory" className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50">Back to Inventory</Link>
      </div>
      <div className="bg-white shadow rounded-lg">
        <DataTable columns={columns} data={data} loading={loading} onRowClick={(row) => navigate(`/inventory/${row.id}/edit`)} />
      </div>
    </div>
  );
}
