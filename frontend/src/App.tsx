import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useEffect } from 'react';
import { useAuth } from './hooks/useAuth';
import Layout from './components/layout/Layout';
import LoginPage from './pages/auth/LoginPage';
import DashboardPage from './pages/DashboardPage';
import AssetListPage from './pages/assets/AssetListPage';
import AssetFormPage from './pages/assets/AssetFormPage';
import AssetDetailPage from './pages/assets/AssetDetailPage';
import WorkOrderListPage from './pages/workorders/WorkOrderListPage';
import WorkOrderFormPage from './pages/workorders/WorkOrderFormPage';
import WorkOrderDetailPage from './pages/workorders/WorkOrderDetailPage';
import MaintenanceRequestListPage from './pages/maintenance/MaintenanceRequestListPage';
import MaintenanceRequestFormPage from './pages/maintenance/MaintenanceRequestFormPage';
import InventoryListPage from './pages/inventory/InventoryListPage';
import InventoryFormPage from './pages/inventory/InventoryFormPage';
import LocationListPage from './pages/locations/LocationListPage';
import LocationFormPage from './pages/locations/LocationFormPage';
import VendorListPage from './pages/vendors/VendorListPage';
import VendorFormPage from './pages/vendors/VendorFormPage';
import PurchaseOrderListPage from './pages/procurement/PurchaseOrderListPage';
import PurchaseOrderFormPage from './pages/procurement/PurchaseOrderFormPage';
import PurchaseOrderDetailPage from './pages/procurement/PurchaseOrderDetailPage';
import InventoryLowStockPage from './pages/inventory/InventoryLowStockPage';
import PreventiveScheduleListPage from './pages/maintenance/PreventiveScheduleListPage';
import PreventiveScheduleFormPage from './pages/maintenance/PreventiveScheduleFormPage';
import InspectionListPage from './pages/maintenance/InspectionListPage';
import InspectionFormPage from './pages/maintenance/InspectionFormPage';
import PeopleListPage from './pages/people/PeopleListPage';
import ReportsPage from './pages/reports/ReportsPage';
import NotificationsPage from './pages/notifications/NotificationsPage';
import SettingsPage from './pages/settings/SettingsPage';

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();
  if (isLoading) return <div className="flex items-center justify-center min-h-screen"><div className="text-lg">Loading...</div></div>;
  if (!isAuthenticated) return <Navigate to="/login" />;
  return <>{children}</>;
}

function App() {
  const { loadUser, isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      loadUser();
    }
  }, []);

  return (
    <BrowserRouter>
      <Toaster position="top-right" />
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<PrivateRoute><Layout /></PrivateRoute>}>
          <Route index element={<Navigate to="/dashboard" />} />
          <Route path="dashboard" element={<DashboardPage />} />
          
          {/* Assets */}
          <Route path="assets" element={<AssetListPage />} />
          <Route path="assets/new" element={<AssetFormPage />} />
          <Route path="assets/:id" element={<AssetDetailPage />} />
          <Route path="assets/:id/edit" element={<AssetFormPage />} />
          
          {/* Work Orders */}
          <Route path="work-orders" element={<WorkOrderListPage />} />
          <Route path="work-orders/new" element={<WorkOrderFormPage />} />
          <Route path="work-orders/:id" element={<WorkOrderDetailPage />} />
          <Route path="work-orders/:id/edit" element={<WorkOrderFormPage />} />
          
          {/* Maintenance Requests */}
          <Route path="maintenance-requests" element={<MaintenanceRequestListPage />} />
          <Route path="maintenance-requests/new" element={<MaintenanceRequestFormPage />} />
          
          {/* Preventive Schedules */}
          <Route path="preventive-schedules" element={<PreventiveScheduleListPage />} />
          <Route path="preventive-schedules/new" element={<PreventiveScheduleFormPage />} />
          
          {/* Inspections */}
          <Route path="inspections" element={<InspectionListPage />} />
          <Route path="inspections/new" element={<InspectionFormPage />} />
          
          {/* Inventory */}
          <Route path="inventory" element={<InventoryListPage />} />
          <Route path="inventory/low-stock" element={<InventoryLowStockPage />} />
          <Route path="inventory/new" element={<InventoryFormPage />} />
          <Route path="inventory/:id/edit" element={<InventoryFormPage />} />
          
          {/* Locations */}
          <Route path="locations" element={<LocationListPage />} />
          <Route path="locations/new" element={<LocationFormPage />} />
          
          {/* Vendors */}
          <Route path="vendors" element={<VendorListPage />} />
          <Route path="vendors/new" element={<VendorFormPage />} />
          
          {/* Purchase Orders */}
          <Route path="purchase-orders" element={<PurchaseOrderListPage />} />
          <Route path="purchase-orders/new" element={<PurchaseOrderFormPage />} />
          <Route path="purchase-orders/:id" element={<PurchaseOrderDetailPage />} />
          
          {/* People */}
          <Route path="people" element={<PeopleListPage />} />
          
          {/* Reports */}
          <Route path="reports" element={<ReportsPage />} />
          
          {/* Notifications */}
          <Route path="notifications" element={<NotificationsPage />} />
          
          {/* Settings */}
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
