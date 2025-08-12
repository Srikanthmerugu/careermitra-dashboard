import React from 'react';
import { 
  FiX, FiCalendar, FiUser, FiBook, 
  FiClock, FiExternalLink, FiCheck, FiXCircle
} from 'react-icons/fi';
import { toast } from 'react-toastify';

const JobPostDetail = ({ post, onClose, onApprove, onReject, onDelete }) => {
  const [rejected_reason, setRejectedReason] = React.useState('');
  const [showRejectForm, setShowRejectForm] = React.useState(false);

  const formatDate = (dateString) => {
    if (!dateString) return 'Not specified';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getStatusBadge = () => {
    switch(post.status) {
      case 0: return <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm">Pending</span>;
      case 1: return <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">Approved</span>;
      case 2: return <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm">Rejected</span>;
      default: return <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm">Unknown</span>;
    }
  };

  const handleReject = () => {
    if (!rejected_reason.trim()) {
      toast.error('Please enter a rejection reason');
      return;
    }
    onReject(post.id, rejected_reason);
    setShowRejectForm(false);
    setRejectedReason('');
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white p-4 border-b flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-800">{post.title}</h2>
          <button 
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <FiX size={24} />
          </button>
        </div>

        <div className="p-6">
          <div className="flex justify-between items-start mb-6">
            <div>
              <span className="text-sm text-gray-500">Job ID: #{post.id}</span>
              <div className="mt-2">
                {getStatusBadge()}
              </div>
            </div>
            {post.status === 2 && post.rejected_reason && (
              <div className="bg-red-50 p-3 rounded-lg">
                <p className="text-red-600 font-medium">Rejection Reason:</p>
                <p className="text-red-500">{post.rejected_reason}</p>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-medium text-gray-500 flex items-center">
                  <FiCalendar className="mr-2" /> Posted Date
                </h3>
                <p className="mt-1 text-gray-700">{formatDate(post.posted_date)}</p>
              </div>

              <div>
                <h3 className="text-sm font-medium text-gray-500 flex items-center">
                  <FiClock className="mr-2" /> Application Deadline
                </h3>
                <p className="mt-1 text-gray-700">{formatDate(post.application_deadline)}</p>
              </div>

              <div>
                <h3 className="text-sm font-medium text-gray-500 flex items-center">
                  <FiUser className="mr-2" /> Age Requirement
                </h3>
                <p className="mt-1 text-gray-700">{post.age || 'Not specified'}</p>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-500 flex items-center">
                <FiBook className="mr-2" /> Qualifications
              </h3>
              <p className="mt-1 text-gray-700 whitespace-pre-line">
                {post.qualifications || 'Not specified'}
              </p>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-500 flex items-center">
              <FiExternalLink className="mr-2" /> Apply Link
            </h3>
            <a 
              href={post.apply_link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="mt-1 text-blue-600 hover:underline break-all"
            >
              {post.apply_link}
            </a>
          </div>

          {showRejectForm ? (
            <div className="bg-gray-50 p-4 rounded-lg mb-6">
              <h3 className="text-lg font-medium text-gray-800 mb-3">Reject Job Post</h3>
              <textarea
                className="w-full p-3 border border-gray-300 rounded-lg mb-3"
                placeholder="Enter the reason for rejection..."
                rows={4}
                value={rejected_reason}
                onChange={(e) => setRejectedReason(e.target.value)}
              />
              <div className="flex gap-3">
                <button
                  onClick={handleReject}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center"
                >
                  <FiXCircle className="mr-2" /> Confirm Rejection
                </button>
                <button
                  onClick={() => {
                    setShowRejectForm(false);
                    setRejectedReason('');
                  }}
                  className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap gap-3">
              {post.status !== 1 && (
                <button
                  onClick={() => onApprove(post.id)}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center"
                >
                  <FiCheck className="mr-2" /> Approve
                </button>
              )}
              {post.status !== 2 && (
                <button
                  onClick={() => setShowRejectForm(true)}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center"
                >
                  <FiXCircle className="mr-2" /> Reject
                </button>
              )}
              {/* <button
                onClick={() => {
                  if (window.confirm('Are you sure you want to delete this job post?')) {
                    onDelete(post.id);
                    onClose();
                  }
                }}
                className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 flex items-center"
              >
                <FiX className="mr-2" /> Delete
              </button> */}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobPostDetail;