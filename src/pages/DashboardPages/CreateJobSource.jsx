import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useAuth } from '../../components/Auth/AuthContext';
import image from '../../assets/Search.jpg'

const CreateJobSource = () => {
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const { token } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post(
        'https://g2u.mavenerp.in/g2uapi/public/api/job-sources',
        { website_url: websiteUrl },
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (response.data.message) {
        toast.success(response.data.message);
        setWebsiteUrl(''); // Reset form after successful submission
      }
    } catch (error) {
      if (error.response) {
        // Handle specific error messages from the API
        toast.error(error.response.data.message || 'Failed to create job source');
      } else {
        toast.error('Network error. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen ">
      <div className="">
        {/* <h2 className="text-2xl font-bold text-gray-800 mb-6">Add New Job Source</h2> */}


        
                <div className='bg-gradient-to-r mb-3 from-amber-500 to-green-100 px-4 py-3 rounded-lg shadow-sm'>
        <h1 className="text-2xl font-bold text-white mb-1">Add New Job Source</h1>
        {/* <p className="text-amber-50 text-sm">Browse all available job sources</p> */}
      </div>

      <div className='flex flex-row-reverse items-center justify-center h-96 '>
            <div>
              <img src={image} width="400px" height="300px" alt="Job Source" />

            </div>
          <form onSubmit={handleSubmit} className="space-y-10 mt-15 max-w-md mx-auto bg-orange-50 rounded-lg shadow-md p-6">
          <div>
            <label htmlFor="websiteUrl" className="block text-sm font-medium text-gray-700 mb-1">
              Website URL
            </label>
            <input
              type="url"
              id="websiteUrl"
              className="w-full px-4 py-2 border bg-white outline-0 border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              placeholder="https://example.com"
              value={websiteUrl}
              onChange={(e) => setWebsiteUrl(e.target.value)}
              required
            />
            <p className="mt-1 text-sm text-gray-500">
              Enter the complete URL of the job source website
            </p>
          </div>

          <div className='flex justify-center'>-- OR -- </div>

          <div>
            <label htmlFor="websiteUrl" className="block text-sm font-medium text-gray-700 mb-1">
              Bulk URL Upload
            </label>
            <input
              type="file"
              id="websiteUrl"
              className="w-full px-4 py-2 border bg-white outline-0 border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              placeholder="https://example.com"
              // value={websiteUrl}
              // onChange={(e) => setWebsiteUrl(e.target.value)}
              // required
            />
            <p className="mt-1 text-sm text-gray-500">
              Upload the Excel file with the full job source website URL.
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-orange-400 hover:bg-orange-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 ${
              loading ? 'opacity-70 cursor-not-allowed' : ''
            }`}
          >
            {loading ? 'Submitting...' : 'Add Job Source'}
          </button>
        </form>
      </div>
        
      
      </div>
    </div>
  );
};

export default CreateJobSource;