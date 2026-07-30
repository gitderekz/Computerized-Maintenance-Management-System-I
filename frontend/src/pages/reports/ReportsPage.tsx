import { useState, useEffect } from 'react';
import { dashboardApi, workOrderApi, assetApi, inventoryApi } from '../../services/api';
import { DashboardStats } from '../../types';

export default function ReportsPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      dashboardApi.getSummary(),
    ]).then(([res]) => {
      setStats(res.data.data);
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-center py-12">Loading...</div>;

  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">Reports</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Asset Summary</h2>
          <dl className="space-y-3">
            <div className="flex justify-between"><dt className="text-sm text-gray-500">Total Assets</dt><dd className="text-sm font-medium">{stats?.assets.total || 0}</dd></div>
            <div className="flex justify-between"><dt className="text-sm text-gray-500">Active</dt><dd className="text-sm font-medium">{stats?.assets.active || 0}</dd></div>
            <div className="flex justify-between"><dt className="text-sm text-gray-500">Under Maintenance</dt><dd className="text-sm font-medium">{stats?.assets.underMaintenance || 0}</dd></div>
            <div className="flex justify-between"><dt className="text-sm text-gray-500">Out of Service</dt><dd className="text-sm font-medium">{stats?.assets.down || 0}</dd></div>
          </dl>
        </div>
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Work Order Summary</h2>
          <dl className="space-y-3">
            <div className="flex justify-between"><dt className="text-sm text-gray-500">Total</dt><dd className="text-sm font-medium">{stats?.workOrders.total || 0}</dd></div>
            <div className="flex justify-between"><dt className="text-sm text-gray-500">In Progress</dt><dd className="text-sm font-medium">{stats?.workOrders.inProgress || 0}</dd></div>
            <div className="flex justify-between"><dt className="text-sm text-gray-500">Completed</dt><dd className="text-sm font-medium">{stats?.workOrders.completed || 0}</dd></div>
            <div className="flex justify-between"><dt className="text-sm text-gray-500">Overdue</dt><dd className="text-sm font-medium text-red-600">{stats?.workOrders.overdue || 0}</dd></div>
          </dl>
        </div>
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Maintenance Requests</h2>
          <dl className="space-y-3">
            <div className="flex justify-between"><dt className="text-sm text-gray-500">Total</dt><dd className="text-sm font-medium">{stats?.maintenanceRequests.total || 0}</dd></div>
            <div className="flex justify-between"><dt className="text-sm text-gray-500">Pending</dt><dd className="text-sm font-medium">{stats?.maintenanceRequests.pending || 0}</dd></div>
            <div className="flex justify-between"><dt className="text-sm text-gray-500">Approved</dt><dd className="text-sm font-medium">{stats?.maintenanceRequests.approved || 0}</dd></div>
            <div className="flex justify-between"><dt className="text-sm text-gray-500">Rejected</dt><dd className="text-sm font-medium">{stats?.maintenanceRequests.rejected || 0}</dd></div>
          </dl>
        </div>
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Inventory Summary</h2>
          <dl className="space-y-3">
            <div className="flex justify-between"><dt className="text-sm text-gray-500">Total Parts</dt><dd className="text-sm font-medium">{stats?.inventory.total || 0}</dd></div>
            <div className="flex justify-between"><dt className="text-sm text-gray-500">Low Stock</dt><dd className="text-sm font-medium text-orange-600">{stats?.inventory.lowStock || 0}</dd></div>
            <div className="flex justify-between"><dt className="text-sm text-gray-500">Out of Stock</dt><dd className="text-sm font-medium text-red-600">{stats?.inventory.outOfStock || 0}</dd></div>
          </dl>
        </div>
      </div>
    </div>
  );
}
