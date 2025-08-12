import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useAuth } from '../../../components/Auth/AuthContext';
import JobPostCard from './JobPostCard';
import JobPostSearch from './JobPostSearch';
import Pagination from './Pagination';
import JobPostDetail from './SingleJobPostDetail';

const JobPosts = () => {
  const [jobPosts, setJobPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTitle, setSearchTitle] = useState('');
  const [searchQualifications, setSearchQualifications] = useState('');
  const [searchDate, setSearchDate] = useState('');
  const [searchApplyLink, setSearchApplyLink] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedPost, setSelectedPost] = useState(null);
  const { token } = useAuth();

  const fetchJobPosts = async () => {
    try {
      setLoading(true);
      const response = await axios.get('https://g2u.mavenerp.in/g2uapi/public/api/job-posts', {
        params: {
          page: currentPage,
          title: searchTitle || undefined,
          qualifications: searchQualifications || undefined,
          created_at: searchDate || undefined,
          apply_link: searchApplyLink || undefined
        },
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      
      setJobPosts(response.data.data);
      setTotalPages(response.data.last_page);
      setLoading(false);
    } catch (error) {
      toast.error('Failed to fetch job posts');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobPosts();
  }, [currentPage]);

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
    fetchJobPosts();
  };

  const handleReset = () => {
    setSearchTitle('');
    setSearchQualifications('');
    setSearchDate('');
    setSearchApplyLink('');
    setCurrentPage(1);
    fetchJobPosts();
  };

  const handleApprove = async (postId) => {
    try {
      const response = await axios.post(
        `https://g2u.mavenerp.in/g2uapi/public/api/job-posts/${postId}/approve`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success(response.data.message);
      fetchJobPosts();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to approve job post');
    }
  };

  const handleReject = async (postId, rejected_reason) => {
    try {
      const response = await axios.post(
        `https://g2u.mavenerp.in/g2uapi/public/api/job-posts/${postId}/reject`,
        { rejected_reason },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success(response.data.message);
      fetchJobPosts();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to reject job post');
    }
  };

  const handleDelete = async (postId) => {
    if (window.confirm('Are you sure you want to delete this job post?')) {
      try {
        await axios.delete(
          `https://g2u.mavenerp.in/g2uapi/public/api/job-posts/${postId}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        toast.success('Job post deleted successfully');
        fetchJobPosts();
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to delete job post');
      }
    }
  };

  const viewPostDetails = async (postId) => {
    try {
      const response = await axios.get(
        `https://g2u.mavenerp.in/g2uapi/public/api/job-posts/${postId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setSelectedPost(response.data);
    } catch (error) {
      toast.error('Failed to fetch job post details');
    }
  };

  const closeDetails = () => {
    setSelectedPost(null);
  };

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className='bg-gradient-to-r mb-3 from-amber-500 to-green-100 px-4 py-3 rounded-lg shadow-sm'>
          <h1 className="text-2xl font-bold text-white mb-1">Job Opportunities</h1>
          <p className="text-amber-50 text-sm">Browse all available job postings</p>
        </div>

          <JobPostSearch 
          searchTitle={searchTitle}
          setSearchTitle={setSearchTitle}
          searchQualifications={searchQualifications}
          setSearchQualifications={setSearchQualifications}
          searchDate={searchDate}
          setSearchDate={setSearchDate}
          searchApplyLink={searchApplyLink}
          setSearchApplyLink={setSearchApplyLink}
          handleSearch={handleSearch}
          handleReset={handleReset}
        />

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-6 mb-8">
              {jobPosts.map((post) => (
                <JobPostCard
                  key={post.id}
                  post={post}
                  onApprove={handleApprove}
                  onReject={handleReject}
                  onDelete={handleDelete}
                  onViewDetails={viewPostDetails}
                />
              ))}
            </div>

            {jobPosts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500">No job posts found</p>
              </div>
            )}

            {totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                setCurrentPage={setCurrentPage}
              />
            )}
          </>
        )}
      </div>

      {selectedPost && (
        <JobPostDetail 
          post={selectedPost} 
          onClose={closeDetails} 
          onApprove={handleApprove}
          onReject={handleReject}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
};

export default JobPosts;