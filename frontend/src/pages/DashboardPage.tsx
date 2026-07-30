import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { dashboardApi, workOrderApi, assetApi, maintenanceRequestApi, inventoryApi } from '../services/api';
import { DashboardStats } from '../types';
import { formatDate, getStatusColor, getStatusLabel } from '../utils/helpers';

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentWorkOrders, setRecentWorkOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [summaryRes, woRes] = await Promise.all([
        dashboardApi.getSummary(),
        workOrderApi.getAll({ limit: 5, sortBy: 'createdAt', sortOrder: 'DESC' }),
      ]);
      setStats(summaryRes.data.data);
      setRecentWorkOrders(woRes.data.data.data || []);
    } catch (err) {
      console.error('Failed to load dashboard', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-12">Loading dashboard...</div>;
  }

  const cards = [
    { label: 'Total Assets', value: stats?.assets.total || 0, href: '/assets', color: 'bg-blue-500' },
    { label: 'Active Work Orders', value: stats?.workOrders.inProgress || 0, href: '/work-orders', color: 'bg-yellow-500' },
    { label: 'Completed', value: stats?.workOrders.completed || 0, href: '/work-orders', color: 'bg-green-500' },
    { label: 'Pending Requests', value: stats?.maintenanceRequests.pending || 0, href: '/maintenance-requests', color: 'bg-purple-500' },
    { label: 'Low Stock Items', value: stats?.inventory.lowStock || 0, href: '/inventory', color: 'bg-red-500' },
    { label: 'Overdue Work Orders', value: stats?.workOrders.overdue || 0, href: '/work-orders', color: 'bg-orange-500' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">Dashboard</h1>
      
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {cards.map((card) => (
          <Link key={card.label} to={card.href} className="relative overflow-hidden rounded-lg bg-white px-4 py-5 shadow sm:px-6 sm:py-6 hover:shadow-md transition-shadow">
            <dt>
              <div className={`absolute rounded-md ${card.color} p-3`}>
                <span className="text-white text-lg font-bold">{card.value}</span>
              </div>
            </dt>
            <dd className="ml-16">
              <p className="text-sm font-medium text-gray-500 truncate">{card.label}</p>
              <p className="text-2xl font-semibold text-gray-900">{card.value}</p>
            </dd>
          </Link>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Recent Work Orders</h2>
          {recentWorkOrders.length === 0 ? (
            <p className="text-gray-500 text-sm">No work orders yet</p>
          ) : (
            <div className="space-y-3">
              {recentWorkOrders.map((wo: any) => (
                <Link key={wo.id} to={`/work-orders/${wo.id}`} className="block p-3 rounded-lg hover:bg-gray-50 border border-gray-200">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{wo.title}</p>
                      <p className="text-xs text-gray-500">{wo.workOrderNumber}</p>
                    </div>
                    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusColor(wo.status)}`}>
                      {getStatusLabel(wo.status)}
                    </span>
                  </div>
                  <div className="mt-2 flex justify-between text-xs text-gray-500">
                    <span>{wo.asset?.name || 'No asset'}</span>
                    <span>{formatDate(wo.createdAt)}</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3">
            <Link to="/work-orders/new" className="p-4 rounded-lg border border-gray-200 hover:bg-indigo-50 hover:border-indigo-300 text-center">
              <span className="text-2xl">🔧</span>
              <p className="mt-1 text-sm font-medium text-gray-900">New Work Order</p>
            </Link>
            <Link to="/assets/new" className="p-4 rounded-lg border border-gray-200 hover:bg-blue-50 hover:border-blue-300 text-center">
              <span className="text-2xl">🏭</span>
              <p className="mt-1 text-sm font-medium text-gray-900">New Asset</p>
            </Link>
            <Link to="/maintenance-requests/new" className="p-4 rounded-lg border border-gray-200 hover:bg-purple-50 hover:border-purple-300 text-center">
              <span className="text-2xl">📋</span>
              <p className="mt-1 text-sm font-medium text-gray-900">New Request</p>
            </Link>
            <Link to="/inventory/new" className="p-4 rounded-lg border border-gray-200 hover:bg-green-50 hover:border-green-300 text-center">
              <span className="text-2xl">📦</span>
              <p className="mt-1 text-sm font-medium text-gray-900">Add Part</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
