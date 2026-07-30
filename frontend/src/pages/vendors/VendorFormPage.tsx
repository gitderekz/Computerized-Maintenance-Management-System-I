import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { vendorApi } from '../../services/api';
import toast from 'react-hot-toast';

export default function VendorFormPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    company: '', contactPerson: '', email: '', phone: '',
    address: '', services: '', status: 'active',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await vendorApi.create(form);
      toast.success('Vendor created');
      navigate('/vendors');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to create');
    } finally { setLoading(false); }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">New Vendor</h1>
      <form onSubmit={handleSubmit} className="bg-white shadow rounded-lg p-6 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2"><label className="block text-sm font-medium text-gray-700">Company *</label>
            <input type="text" required value={form.company} onChange={(e) => setForm({...form, company: e.target.value})}
              className="mt-1 block w-full rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm" /></div>
          <div><label className="block text-sm font-medium text-gray-700">Contact Person</label>
            <input type="text" value={form.contactPerson} onChange={(e) => setForm({...form, contactPerson: e.target.value})}
              className="mt-1 block w-full rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm" /></div>
          <div><label className="block text-sm font-medium text-gray-700">Email</label>
            <input type="email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})}
              className="mt-1 block w-full rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm" /></div>
          <div><label className="block text-sm font-medium text-gray-700">Phone</label>
            <input type="text" value={form.phone} onChange={(e) => setForm({...form, phone: e.target.value})}
              className="mt-1 block w-full rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm" /></div>
          <div><label className="block text-sm font-medium text-gray-700">Status</label>
            <select value={form.status} onChange={(e) => setForm({...form, status: e.target.value})}
              className="mt-1 block w-full rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm">
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="suspended">Suspended</option>
            </select></div>
        </div>
        <div><label className="block text-sm font-medium text-gray-700">Address</label>
          <textarea value={form.address} onChange={(e) => setForm({...form, address: e.target.value})} rows={2}
            className="mt-1 block w-full rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm" /></div>
        <div className="flex justify-end gap-3 pt-4">
          <button type="button" onClick={() => navigate('/vendors')} className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50">Cancel</button>
          <button type="submit" disabled={loading} className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-50">{loading ? 'Saving...' : 'Create'}</button>
        </div>
      </form>
    </div>
  );
}
