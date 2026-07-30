import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { userApi } from '../../services/api';
import { getStatusColor, getStatusLabel } from '../../utils/helpers';

export default function PeopleListPage() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    userApi.getAll({ limit: 100 }).then(r => setData(r.data.data.data || [])).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-center py-12">Loading...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">People</h1>
        <Link to="/people/new" className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500">+ New User</Link>
      </div>
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-300">
          <thead><tr>
            <th className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Name</th>
            <th className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Email</th>
            <th className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Job Title</th>
            <th className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Department</th>
            <th className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Status</th>
          </tr></thead>
          <tbody className="divide-y divide-gray-200">
            {data.map((u: any) => (
              <tr key={u.id} className="hover:bg-gray-50">
                <td className="px-3 py-4 text-sm font-medium text-gray-900">{u.firstName} {u.lastName}</td>
                <td className="px-3 py-4 text-sm text-gray-700">{u.email}</td>
                <td className="px-3 py-4 text-sm text-gray-700">{u.jobTitle || '-'}</td>
                <td className="px-3 py-4 text-sm text-gray-700">{u.department || '-'}</td>
                <td className="px-3 py-4 text-sm"><span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusColor(u.isActive ? 'active' : 'inactive')}`}>{u.isActive ? 'Active' : 'Inactive'}</span></td>
              </tr>
            ))}
            {data.length === 0 && <tr><td colSpan={5} className="px-3 py-8 text-center text-sm text-gray-500">No users found</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
