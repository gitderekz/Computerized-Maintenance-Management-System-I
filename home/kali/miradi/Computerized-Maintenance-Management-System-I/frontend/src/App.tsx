import PurchaseOrderFormPage from './pages/procurement/PurchaseOrderFormPage';

// ... existing imports ...

          {/* Purchase Orders */}
          <Route path="purchase-orders" element={<PurchaseOrderListPage />} />
          <Route path="purchase-orders/new" element={<PurchaseOrderFormPage />} />