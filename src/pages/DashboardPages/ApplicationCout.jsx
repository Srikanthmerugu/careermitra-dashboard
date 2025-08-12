import React, { useState, useEffect } from 'react';
import { useAuth } from '../../components/Auth/AuthContext';


const ApplicationCout = () => {
  const [clickData, setClickData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
    const { token } = useAuth();
  

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('https://g2u.mavenerp.in/g2uapi/public/api/click-counts',
        
        // { website_url: websiteUrl },
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          }
        }
      );
        if (!response.ok) {
          throw new Error('Failed to fetch data');
        }
        const data = await response.json();
        
        if (data.status && data.data) {
          setClickData(data.data);
        } else {
          throw new Error('Invalid data format');
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          Error: {error}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4">
        
                <div className='bg-gradient-to-r mb-3 from-amber-500 to-green-100 px-4 py-3 rounded-lg shadow-sm'>
        <h1 className="text-2xl font-bold text-white mb-1">Appilcation Track</h1>
        <p className="text-amber-50 text-sm">User Views Jobs </p>
      </div>
      <div className="max-w-4xl mx-auto">
        {/* Click Counts Table */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Link</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Clicks</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {clickData.map((item, index) => (
                  <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600 underline">
                      <a href={item.link_identifier} target="_blank" rel="noopener noreferrer">
                        {item.link_identifier}
                      </a>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                        {item.total_clicks}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {clickData.length === 0 && (
          <div className="mt-4 p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded">
            <p className="text-sm text-yellow-700">
              No click data available.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ApplicationCout;