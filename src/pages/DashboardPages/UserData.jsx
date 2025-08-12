import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { useAuth } from '../../components/Auth/AuthContext';

const UserData = () => {
  const { token } = useAuth();
  const [selectedUser, setSelectedUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all users
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch('https://g2u.mavenerp.in/g2uapi/public/api/users', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        
        if (!response.ok) {
          throw new Error('Failed to fetch users');
        }
        
        const data = await response.json();
        setUsers(data.data);
      } catch (error) {
        toast.error(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [token]);

  // Fetch single user details when selected
  useEffect(() => {
    if (selectedUser) {
      const fetchUserDetails = async () => {
        try {
          const response = await fetch(`https://g2u.mavenerp.in/g2uapi/public/api/users/${selectedUser.id}`, {
            headers: {
              'Authorization': `Bearer ${token}`
            }
          });
          
          if (!response.ok) {
            throw new Error('Failed to fetch user details');
          }
          
          const userData = await response.json();
          setSelectedUser(userData);
        } catch (error) {
          toast.error(error.message);
        }
      };

      fetchUserDetails();
    }
  }, [selectedUser?.id, token]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className='bg-gradient-to-r mb-3 from-amber-500 to-green-100 px-4 py-1 rounded-lg shadow-sm'>
        <h1 className="text-2xl font-bold text-white mb-1">Users Data</h1>
        <p className="text-amber-50 text-sm">User Data for CareerMitra</p>
      </div>

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left Side - User Table (60%) */}
        <div className="w-full lg:w-3/4 bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="p-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">All Users ({users.length})</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {users.map((user) => (
                  <tr 
                    key={user.id} 
                    onClick={() => setSelectedUser(user)}
                    className={`cursor-pointer hover:bg-gray-50 ${selectedUser?.id === user.id ? 'bg-blue-50' : ''}`}
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="">
                          <div className="text-sm font-medium text-gray-900">{user.name}</div>
                          <div className="text-sm text-gray-500">{user.age} years</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.email}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.current_location}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Side - User Details (40%) */}
        <div className="w-full lg:w-2/5 bg-white rounded-lg shadow-sm overflow-hidden">
          {selectedUser ? (
            <div>
              <div className="p-4 border-b border-gray-200 bg-gray-50">
                <h2 className="text-lg font-semibold text-gray-900">User Details</h2>
              </div>
              <div className="p-6">
                <div className="flex items-start mb-6">
                  <div className="flex-shrink-0 h-16 w-16 rounded-full bg-blue-100 flex items-center justify-center">
                    <span className="text-blue-600 text-2xl font-medium">{selectedUser.name.charAt(0)}</span>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-xl font-bold text-gray-900">{selectedUser.name}</h3>
                    <p className="text-sm text-gray-500">{selectedUser.current_status}</p>
                    <p className="text-sm text-gray-500 mt-1">{selectedUser.email}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  <div className="border-b pb-4">
                    <h4 className="text-sm font-medium text-gray-500 mb-2">BASIC INFORMATION</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-gray-500">Age</p>
                        <p className="text-sm font-medium">{selectedUser.age}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Gender</p>
                        <p className="text-sm font-medium">{selectedUser.gender}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Phone</p>
                        <p className="text-sm font-medium">{selectedUser.phone}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Date of Birth</p>
                        <p className="text-sm font-medium">{selectedUser.date_of_birth}</p>
                      </div>
                    </div>
                  </div>

                  <div className="border-b pb-4">
                    <h4 className="text-sm font-medium text-gray-500 mb-2">EDUCATION</h4>
                    <div className="space-y-2">
                      <div>
                        <p className="text-xs text-gray-500">Highest Qualification</p>
                        <p className="text-sm font-medium">{selectedUser.highest_qualification}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">University</p>
                        <p className="text-sm font-medium">{selectedUser.college_university}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Educational Qualification</p>
                        <p className="text-sm font-medium">{selectedUser.educational_qualification}</p>
                      </div>
                    </div>
                  </div>

                  <div className="pb-4">
                    <h4 className="text-sm font-medium text-gray-500 mb-2">LOCATION & DETAILS</h4>
                    <div className="space-y-2">
                      <div>
                        <p className="text-xs text-gray-500">Current Location</p>
                        <p className="text-sm font-medium">{selectedUser.current_location}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">City</p>
                        <p className="text-sm font-medium">{selectedUser.city}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Local Area</p>
                        <p className="text-sm font-medium">{selectedUser.local}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Member Since</p>
                        <p className="text-sm font-medium">{new Date(selectedUser.created_at).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Details</p>
                        <p className="text-sm font-medium">{selectedUser.details}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center p-6">
              <div className="text-center">
                <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <h3 className="mt-2 text-sm font-medium text-gray-900">No user selected</h3>
                <p className="mt-1 text-sm text-gray-500">Click on a user from the list to view details</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserData;