import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FiExternalLink, FiCalendar, FiUser, FiBook, FiClock, FiMail, FiCopy } from 'react-icons/fi';
import { FaRegBuilding } from 'react-icons/fa';
import { useAuth } from '../../components/Auth/AuthContext';

const JobPosts = () => {
  const [jobPosts, setJobPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
    const { token } = useAuth(); // Get the token from the auth context
  

  useEffect(() => {
    const fetchJobPosts = async () => {
      try {
        const response = await axios.get('https://g2u.mavenerp.in/g2uapi/public/api/job-posts', {
          params: {
            page: currentPage,
            search: searchTerm
          },
          headers: {
            Authorization: `Bearer ${token}` // Add the authorization header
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

    fetchJobPosts();
  }, [currentPage, searchTerm]);

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard!');
  };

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

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto">
        

         <div className='bg-gradient-to-r mb-3 from-amber-500 to-green-100 px-4 py-3 rounded-lg shadow-sm'>
        <h1 className="text-2xl font-bold text-white mb-1">Job Opportunities</h1>
        <p className="text-amber-50 text-sm">Browse all available job postings</p>
      </div>

        <div className="bg-white rounded-lg shadow-md p-4 md:p-6 mb-6">
          <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-grow">
              <input
                type="text"
                placeholder="Search job posts..."
                className="pl-4 pr-4 py-2 w-full outline-none border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 bg-orange-400 text-white rounded-lg hover:bg-orange-400 transition-colors"
            >
              Search
            </button>
          </form>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-6 mb-8">
              {jobPosts.map((post) => (
                <div key={post.id} className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow">
                  <div className="p-6">
                    <div className="flex relative  justify-between items-start mb-4">
                      <span className= 'absolute right-0 top-0 text-white bg-orange-400 rounded-full px-2 py-1 text-sm font-semibold '>Applied 503</span>

                      <h3 className="text-xl font-semibold text-gray-800">{post.title}</h3>
                      <span className="text-xs text-gray-500">
                        #{post.id}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                      <div className="flex items-center">
                        <FiCalendar className="text-gray-500 mr-2" />
                        <div>
                          <p className="text-sm text-gray-500">Posted Date</p>
                          <p className="text-gray-700">{formatDate(post.posted_date)}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center">
                        <FiClock className="text-gray-500 mr-2" />
                        <div>
                          <p className="text-sm text-gray-500">Deadline</p>
                          <p className="text-gray-700">{formatDate(post.application_deadline)}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center">
                        <FiUser className="text-gray-500 mr-2" />
                        <div>
                          <p className="text-sm text-gray-500">Age Requirement</p>
                          <p className="text-gray-700">{post.age || 'Not specified'}</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mb-4">
                      <div className="flex items-center mb-2">
                        <FiBook className="text-gray-500 mr-2" />
                        <p className="text-sm text-gray-500">Qualifications</p>
                      </div>
                      <p className="text-gray-700 pl-6">
                        {post.qualifications || 'Not specified'}
                      </p>
                    </div>
                    
                    <div className="mb-4">
                      <div className="flex items-center mb-2">
                        <FaRegBuilding className="text-gray-500 mr-2" />
                        <p className="text-sm text-gray-500">Source</p>
                      </div>
                      <div className="flex items-center pl-6">
                        <a 
                          href={post.job_source.website_url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline truncate"
                        >
                          {post.job_source.website_url}
                        </a>
                        <button 
                          onClick={() => copyToClipboard(post.job_source.website_url)}
                          className="ml-2 p-1 text-gray-500 hover:text-blue-600"
                          title="Copy URL"
                        >
                          <FiCopy size={16} />
                        </button>
                      </div>
                    </div>
                    
                    {/* <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mt-6">
                      {post.apply_link.startsWith('mailto:') ? (
                        <div className="flex items-center">
                          <FiMail className="text-gray-500 mr-2" />
                          <span className="text-sm text-gray-700">Email application required</span>
                        </div>
                      ) : (
                        <a
                          href={post.apply_link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                        >
                          Apply Now <FiExternalLink className="ml-2" />
                        </a>
                      )}
                      
                      {post.deleted_at && (
                        <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded">
                          Archived
                        </span>
                      )}
                    </div> */}
                  </div>
                </div>
              ))}
            </div>

            {jobPosts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500">No job posts found</p>
              </div>
            )}

            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 mt-8">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 rounded-md border border-gray-300 disabled:opacity-50 hover:bg-gray-100"
                >
                  Previous
                </button>
                
                <span className="text-gray-700">
                  Page {currentPage} of {totalPages}
                </span>
                
                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 rounded-md border border-gray-300 disabled:opacity-50 hover:bg-gray-100"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default JobPosts;