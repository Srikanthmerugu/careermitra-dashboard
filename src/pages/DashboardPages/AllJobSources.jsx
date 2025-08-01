import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FiExternalLink, FiCopy, FiSearch, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { useAuth } from '../../components/Auth/AuthContext';

const AllJobSources = () => {
  const [jobSources, setJobSources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const { token } = useAuth();

  useEffect(() => {
    const fetchJobSources = async () => {
      try {
        const response = await axios.get('https://g2u.mavenerp.in/g2uapi/public/api/job-sources', {
          params: {
            page: currentPage,
            search: searchTerm
          },
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        
        setJobSources(response.data.data);
        setTotalPages(response.data.last_page);
        setLoading(false);
      } catch (error) {
        if (error.response && error.response.status === 401) {
          toast.error('Session expired. Please login again.');
        } else {
          toast.error('Failed to fetch job sources');
        }
        setLoading(false);
      }
    };

    if (token) {
      fetchJobSources();
    }
  }, [currentPage, searchTerm, token]);

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast.success('URL copied to clipboard!');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
  };

  if (!token) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-400"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen ">
      <div className="max-w-7xl mx-auto">
        {/* <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Job Sources</h1>
          <p className="text-gray-600">Browse all available job sources</p>
        </div> */}


                <div className='bg-gradient-to-r mb-3 from-amber-500 to-green-100 px-4 py-3 rounded-lg shadow-sm'>
        <h1 className="text-2xl font-bold text-white mb-1">Job Sources</h1>
        <p className="text-amber-50 text-sm">Browse all available job sources</p>
      </div>

        <div className="bg-white rounded-lg shadow-md p-4 md:p-6 mb-6">
          <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-grow">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiSearch className="text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search job sources..."
                className="pl-10 pr-4 py-2 w-full border outline-none border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 bg-orange-400 text-white rounded-lg hover:bg-orange-500 transition-colors"
            >
              Search
            </button>
          </form>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-400"></div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {jobSources.map((source) => (
                <div key={source.id} className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow">
                  <div className="p-5">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-lg font-semibold text-gray-800 truncate">
                        Source #{source.id}
                      </h3>
                      <span className="text-xs text-gray-500">
                        {new Date(source.created_at).toLocaleDateString()}
                      </span>
                    </div>
                    
                    <div className="mb-4">
                      <p className="text-sm text-gray-600 mb-1">Website URL:</p>
                      <div className="flex items-center">
                        <a 
                          href={source.website_url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline truncate flex-1"
                        >
                          {source.website_url}
                        </a>
                        <button 
                          onClick={() => copyToClipboard(source.website_url)}
                          className="ml-2 p-1 text-gray-500 hover:text-blue-600"
                          title="Copy URL"
                        >
                          <FiCopy size={16} />
                        </button>
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <a
                        href={source.website_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center text-sm text-blue-600 hover:text-blue-800"
                      >
                        Visit Website <FiExternalLink className="ml-1" />
                      </a>
                      {source.deleted_at && (
                        <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded">
                          Archived
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {jobSources.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500">No job sources found</p>
              </div>
            )}

            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 mt-8">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="p-2 rounded-md border border-gray-300 disabled:opacity-50 hover:bg-gray-100"
                >
                  <FiChevronLeft />
                </button>
                
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`w-10 h-10 rounded-md ${currentPage === page ? 'bg-blue-600 text-white' : 'border border-gray-300 hover:bg-gray-100'}`}
                  >
                    {page}
                  </button>
                ))}
                
                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="p-2 rounded-md border border-gray-300 disabled:opacity-50 hover:bg-gray-100"
                >
                  <FiChevronRight />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default AllJobSources;