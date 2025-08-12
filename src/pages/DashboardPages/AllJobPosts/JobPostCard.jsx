import React, { useState } from 'react';
import { 
  FiExternalLink, FiCalendar, FiUser, FiBook, 
  FiClock, FiCopy, FiCheck, FiX, FiEdit2, FiTrash2, FiEye
} from 'react-icons/fi';
import { FaRegBuilding } from 'react-icons/fa';
import { SiGithubactions } from "react-icons/si";
import { toast } from 'react-toastify';

const JobPostCard = ({ post, onApprove, onReject, onDelete, onViewDetails }) => {
  const [rejectedPostId, setRejectedPostId] = useState(null);
  const [rejected_reason, setRejectedReason] = useState('');

  const formatDate = (dateString) => {
    if (!dateString || dateString.toLowerCase().includes('not specified')) {
      return 'Not specified';
    }
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard!');
  };

  const handleRejectSubmit = (postId) => {
    if (!rejected_reason.trim()) {
      toast.error('Please enter a rejection reason');
      return;
    }
    onReject(postId, rejected_reason);
    setRejectedPostId(null);
    setRejectedReason('');
  };

  const cancelReject = () => {
    setRejectedPostId(null);
    setRejectedReason('');
  };

  const getStatusBadge = () => {
    switch(parseInt(post.status)) {
      case 0: 
        return (
          <div className="flex items-center">
            <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded mr-2">
              Pending Approval
            </span>
            <span className="text-xs text-gray-500">From Source</span>
          </div>
        );
      case 1: 
        return (
          <div className="flex items-center">
            <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded mr-2">
              Approved
            </span>
            <span className="text-xs text-gray-500">By Admin</span>
          </div>
        );
      case 2: 
        return (
          <div className="flex items-center">
            <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded mr-2">
              Rejected
            </span>
            <span className="text-xs text-gray-500">By Admin</span>
          </div>
        );
      default: 
        return <span className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded">Unknown</span>;
    }
  };

  return (
    <div className={`rounded-lg shadow-md overflow-hidden border ${
      post.rejected_reason 
        ? 'border-red-300 bg-red-50' 
        : post.status === '1'
          ? 'border-green-300 bg-green-50'
          : 'border-gray-100 bg-white'
    } hover:shadow-lg transition-shadow`}>
      <div className="p-4 h-full flex flex-col">
        <div className="flex justify-between items-start mb-3">
          <div className="flex-1">
            <h3 
              className="text-lg font-semibold text-gray-800 hover:text-blue-600 cursor-pointer line-clamp-2"
              onClick={() => onViewDetails(post.id)}
            >
              {post.title}
            </h3>
            <div className="mt-1">
              {getStatusBadge()}
            </div>
          </div>
          <span className="text-xs text-gray-500 ml-2">
            #{post.id}
          </span>
        </div>
        
        {post.rejected_reason && (
          <div className="mb-3 bg-red-100 p-2 rounded">
            <p className="text-xs text-red-700">
              <span className="font-medium">Rejection Reason:</span> {post.rejected_reason}
            </p>
          </div>
        )}

        <div className="grid grid-cols-2 gap-3 mb-3">
          <div className="flex items-start">
            <FiCalendar className="text-gray-500 mr-2 mt-1 flex-shrink-0" />
            <div>
              <p className="text-xs text-gray-500">Posted</p>
              <p className="text-sm text-gray-700">{formatDate(post.posted_date)}</p>
            </div>
          </div>
          
          <div className="flex items-start">
            <FiClock className="text-gray-500 mr-2 mt-1 flex-shrink-0" />
            <div>
              <p className="text-xs text-gray-500">Deadline</p>
              <p className="text-sm text-gray-700">{formatDate(post.application_deadline)}</p>
            </div>
          </div>
          
          <div className="flex items-start">
            <FiUser className="text-gray-500 mr-2 mt-1 flex-shrink-0" />
            <div>
              <p className="text-xs text-gray-500">Age</p>
              <p className="text-sm text-gray-700">{post.age || 'Not specified'}</p>
            </div>
          </div>

          <div className="flex items-start">
            <FiBook className="text-gray-500 mr-2 mt-1 flex-shrink-0" />
            <div>
              <p className="text-xs text-gray-500">Qualifications</p>
              <p className="text-sm text-gray-700 line-clamp-2">{post.qualifications || 'Not specified'}</p>
            </div>
          </div>
        </div>
        
        <div className="mb-3">
          <div className="flex items-center">
            <FaRegBuilding className="text-gray-500 mr-2 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-gray-500">Source Website</p>
              <div className="flex items-center">
                <a 
                  href={post.job_source?.website_url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sm text-blue-600 hover:underline truncate"
                >
                  {post.job_source?.website_url}
                </a>
                <button 
                  onClick={() => copyToClipboard(post.job_source?.website_url)}
                  className="ml-1 p-1 text-gray-500 hover:text-blue-600"
                  title="Copy URL"
                >
                  <FiCopy size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-3">
          <div className="flex items-center">
            <FiExternalLink className="text-gray-500 mr-2 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-gray-500">Apply Link</p>
              <div className="flex items-center">
                <a 
                  href={post.apply_link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sm text-blue-600 hover:underline truncate"
                >
                  {post.apply_link}
                </a>
                <button 
                  onClick={() => copyToClipboard(post.apply_link)}
                  className="ml-1 p-1 text-gray-500 hover:text-blue-600"
                  title="Copy URL"
                >
                  <FiCopy size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-auto pt-2">
          <div className="flex justify-end gap-2">
            {rejectedPostId === post.id ? (
              <div className="w-full">
                <textarea
                  className="w-full p-2 border border-gray-300 rounded-md mb-2 text-sm"
                  placeholder="Enter rejection reason..."
                  value={rejected_reason}
                  onChange={(e) => setRejectedReason(e.target.value)}
                  rows={2}
                  required
                />
                <div className="flex justify-end gap-2">
                  <button
                    onClick={cancelReject}
                    className="flex items-center px-2 py-1 bg-gray-500 text-white rounded-md hover:bg-gray-600 text-sm"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => handleRejectSubmit(post.id)}
                    className="flex items-center px-2 py-1 bg-red-600 text-white rounded-md hover:bg-red-700 text-sm"
                  >
                    <FiX className="mr-1" /> Reject
                  </button>
                </div>
              </div>
            ) : (
              <>
                <button
                  onClick={() => onViewDetails(post.id)}
                  className="flex items-center px-2 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm"
                  title="View Details"
                >
                  <FiEye size={14} />
                </button>
                {post.status === '0' && (
                  <button
                    onClick={() => onApprove(post.id)}
                    className="flex items-center px-2 py-1 bg-green-600 text-white rounded-md hover:bg-green-700 text-sm"
                    title="Approve"
                  >
                    <FiCheck size={14} />
                  </button>
                )}
                {post.status !== '2' && (
                  <button
                    onClick={() => setRejectedPostId(post.id)}
                    className="flex items-center px-2 py-1 bg-red-600 text-white rounded-md hover:bg-red-700 text-sm"
                    title="Reject"
                  >
                    <FiX size={14} />
                  </button>
                )}
                    {/* <button
                    onClick={() => onDelete(post.id)}
                    className="flex items-center px-2 py-1 bg-gray-600 text-white rounded-md hover:bg-gray-700 text-sm"
                    title="Delete"
                    >
                    <FiTrash2 size={14} />
                    </button> */}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobPostCard;