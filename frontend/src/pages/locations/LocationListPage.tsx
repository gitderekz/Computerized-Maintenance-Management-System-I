import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { locationApi } from '../../services/api';
import { getStatusColor, getStatusLabel } from '../../utils/helpers';

export default function LocationListPage() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    locationApi.getAll({ limit: 100 }).then(r => setData(r.data.data.data || [])).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-center py-12">Loading...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Locations</h1>
        <Link to="/locations/new" className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500">+ New Location</Link>
      </div>
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-300">
          <thead><tr>
            <th className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Name</th>
            <th className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Code</th>
            <th className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Type</th>
            <th className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Status</th>
          </tr></thead>
          <tbody className="divide-y divide-gray-200">
            {data.map((loc: any) => (
              <tr key={loc.id} className="hover:bg-gray-50">
                <td className="px-3 py-4 text-sm text-gray-900">{loc.name}</td>
                <td className="px-3 py-4 text-sm text-gray-700">{loc.code}</td>
                <td className="px-3 py-4 text-sm text-gray-700">{loc.type}</td>
                <td className="px-3 py-4 text-sm"><span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusColor(loc.status)}`}>{getStatusLabel(loc.status)}</span></td>
              </tr>
            ))}
            {data.length === 0 && <tr><td colSpan={4} className="px-3 py-8 text-center text-sm text-gray-500">No locations found</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
