import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { workOrderApi } from '../../services/api';
import { getStatusColor, getStatusLabel, getPriorityColor, formatDate } from '../../utils/helpers';
import toast from 'react-hot-toast';

export default function WorkOrderDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [wo, setWo] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [comment, setComment] = useState('');

  useEffect(() => { loadWorkOrder(); }, [id]);

  const loadWorkOrder = async () => {
    try {
      const res = await workOrderApi.getById(parseInt(id!));
      setWo(res.data.data);
    } catch { toast.error('Failed to load work order'); }
    finally { setLoading(false); }
  };

  const handleStatusChange = async (status: string) => {
    try {
      await workOrderApi.updateStatus(parseInt(id!), status);
      toast.success(`Status changed to ${getStatusLabel(status)}`);
      loadWorkOrder();
    } catch (err: any) { toast.error(err.response?.data?.message || 'Failed to update status'); }
  };

  const handleAddComment = async () => {
    if (!comment.trim()) return;
    try {
      await workOrderApi.addComment(parseInt(id!), { content: comment });
      setComment('');
      toast.success('Comment added');
      loadWorkOrder();
    } catch { toast.error('Failed to add comment'); }
  };

  const handleDelete = async () => {
    if (!confirm('Delete this work order?')) return;
    try {
      await workOrderApi.delete(parseInt(id!));
      toast.success('Work order deleted');
      navigate('/work-orders');
    } catch { toast.error('Failed to delete'); }
  };

  if (loading) return <div className="text-center py-12">Loading...</div>;
  if (!wo) return <div className="text-center py-12">Not found</div>;

  const statusActions: Record<string, string[]> = {
    draft: ['submit'],
    submitted: ['approve', 'cancel'],
    approved: ['assign'],
    assigned: ['start'],
    in_progress: ['complete', 'hold'],
    on_hold: ['resume'],
    completed: ['close'],
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">{wo.title}</h1>
          <p className="text-sm text-gray-500">{wo.workOrderNumber}</p>
        </div>
        <div className="flex gap-3">
          <Link to={`/work-orders/${id}/edit`} className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500">Edit</Link>
          <button onClick={handleDelete} className="rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-500">Delete</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white shadow rounded-lg p-6">
            <div className="flex gap-2 mb-4">
              <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusColor(wo.status)}`}>{getStatusLabel(wo.status)}</span>
              <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getPriorityColor(wo.priority)}`}>{getStatusLabel(wo.priority)}</span>
            </div>
            <dl className="grid grid-cols-2 gap-4">
              <div><dt className="text-sm text-gray-500">Asset</dt><dd className="text-sm text-gray-900">{wo.asset?.name || '-'}</dd></div>
              <div><dt className="text-sm text-gray-500">Assigned To</dt><dd className="text-sm text-gray-900">{wo.assignee ? `${wo.assignee.firstName} ${wo.assignee.lastName}` : 'Unassigned'}</dd></div>
              <div><dt className="text-sm text-gray-500">Type</dt><dd className="text-sm text-gray-900">{getStatusLabel(wo.maintenanceType)}</dd></div>
              <div><dt className="text-sm text-gray-500">Created</dt><dd className="text-sm text-gray-900">{formatDate(wo.createdAt, 'time')}</dd></div>
            </dl>
            {wo.description && <div className="mt-4"><dt className="text-sm text-gray-500 mb-1">Description</dt><dd className="text-sm text-gray-900">{wo.description}</dd></div>}
          </div>

          {wo.tasks && wo.tasks.length > 0 && (
            <div className="bg-white shadow rounded-lg p-6">
              <h2 className="text-lg font-medium text-gray-900 mb-4">Tasks</h2>
              <ul className="space-y-2">
                {wo.tasks.map((task: any) => (
                  <li key={task.id} className="flex items-center gap-3 p-2 rounded hover:bg-gray-50">
                    <span className={`w-2 h-2 rounded-full ${task.isCompleted ? 'bg-green-500' : 'bg-gray-300'}`} />
                    <span className={`text-sm ${task.isCompleted ? 'line-through text-gray-400' : 'text-gray-700'}`}>{task.title}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Comments</h2>
            <div className="space-y-3 mb-4">
              {(wo.comments || []).map((c: any) => (
                <div key={c.id} className="p-3 bg-gray-50 rounded-lg">
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span className="font-medium">{c.user?.firstName} {c.user?.lastName}</span>
                    <span>{formatDate(c.createdAt, 'time')}</span>
                  </div>
                  <p className="text-sm text-gray-700">{c.content}</p>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input type="text" value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Add a comment..."
                className="block w-full rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm" />
              <button onClick={handleAddComment} className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500">Send</button>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Actions</h2>
            <div className="space-y-2">
              {wo.status === 'draft' && <button onClick={() => handleStatusChange('submitted')} className="block w-full text-center rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500">Submit</button>}
              {wo.status === 'submitted' && <button onClick={() => handleStatusChange('approved')} className="block w-full text-center rounded-md bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-500">Approve</button>}
              {wo.status === 'approved' && <button onClick={() => handleStatusChange('assigned')} className="block w-full text-center rounded-md bg-purple-600 px-4 py-2 text-sm font-semibold text-white hover:bg-purple-500">Assign</button>}
              {wo.status === 'assigned' && <button onClick={() => handleStatusChange('in_progress')} className="block w-full text-center rounded-md bg-yellow-600 px-4 py-2 text-sm font-semibold text-white hover:bg-yellow-500">Start Work</button>}
              {wo.status === 'in_progress' && <button onClick={() => handleStatusChange('completed')} className="block w-full text-center rounded-md bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-500">Complete</button>}
              {wo.status === 'completed' && <button onClick={() => handleStatusChange('closed')} className="block w-full text-center rounded-md bg-gray-600 px-4 py-2 text-sm font-semibold text-white hover:bg-gray-500">Close</button>}
              {!['completed', 'closed', 'cancelled'].includes(wo.status) && <button onClick={() => handleStatusChange('cancelled')} className="block w-full text-center rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-500">Cancel</button>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
