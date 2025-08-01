import { useState } from 'react';

const UserData = () => {
  const [selectedUser, setSelectedUser] = useState(null);

  // Sample Indian user data
  const users = [
    {
      id: 1,
      name: "Rahul Sharma",
      email: "rahul.sharma@example.com",
      phone: "(91) 98765-43210",
      role: "Software Engineer",
      age: 28,
      gender: "Male",
      qualification: "B.Tech Computer Science",
      university: "IIT Delhi",
      location: "Bangalore, India",
      jobTypes: ["Full-time", "Remote"],
      medical: "None",
      joinedDate: "2025-05-15"
    },
    {
      id: 2,
      name: "Priya Patel",
      email: "priya.patel@example.com",
      phone: "(91) 87654-32109",
      role: "Marketing Manager",
      age: 32,
      gender: "Female",
      qualification: "MBA Marketing",
      university: "IIM Ahmedabad",
      location: "Mumbai, India",
      jobTypes: ["Full-time", "Hybrid"],
      medical: "Asthma",
      joinedDate: "2025-11-22"
    },
    {
      id: 3,
      name: "Amit Singh",
      email: "amit.singh@example.com",
      phone: "(91) 76543-21098",
      role: "Civil Engineer",
      age: 35,
      gender: "Male",
      qualification: "B.E Civil",
      university: "NIT Surat",
      location: "Delhi, India",
      jobTypes: ["Government", "UPSC"],
      medical: "None",
      joinedDate: "2025-08-10"
    },
    {
      id: 4,
      name: "Neha Gupta",
      email: "neha.gupta@example.com",
      phone: "(91) 65432-10987",
      role: "HR Specialist",
      age: 29,
      gender: "Female",
      qualification: "MA Psychology",
      university: "Delhi University",
      location: "Hyderabad, India",
      jobTypes: ["Full-time", "On-site"],
      medical: "None",
      joinedDate: "2025-01-05"
    },
    {
      id: 5,
      name: "Vikram Joshi",
      email: "vikram.joshi@example.com",
      phone: "(91) 94321-09876",
      role: "Bank Manager",
      age: 42,
      gender: "Male",
      qualification: "MBA Finance",
      university: "XLRI Jamshedpur",
      location: "Kolkata, India",
      jobTypes: ["SSC", "Banking"],
      medical: "Diabetes",
      joinedDate: "2015-06-18"
    },
    {
      id: 6,
      name: "Ananya Reddy",
      email: "ananya.reddy@example.com",
      phone: "(91) 83210-98765",
      role: "Data Scientist",
      age: 26,
      gender: "Female",
      qualification: "M.Sc Data Science",
      university: "IISc Bangalore",
      location: "Chennai, India",
      jobTypes: ["Remote", "Contract"],
      medical: "None",
      joinedDate: "2025-09-30"
    }
  ];

  return (
    <div className="min-h-screen ">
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
                  {/* <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th> */}
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                  {/* <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Phone</th> */}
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
                        {/* <div className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                          <span className="text-blue-600 font-medium">{user.name.charAt(0)}</span>
                        </div> */}
                        <div className="">
                          <div className="text-sm font-medium text-gray-900">{user.name}</div>
                          <div className="text-sm text-gray-500">{user.age} years</div>
                        </div>
                      </div>
                    </td>
                    {/* <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                        {user.role}
                      </span> 
                    </td> */}
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.email}</td>
                    {/* <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.phone}</td> */}
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.location}</td>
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
                    <p className="text-sm text-gray-500">{selectedUser.role}</p>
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
                        <p className="text-xs text-gray-500">Medical</p>
                        <p className="text-sm font-medium">{selectedUser.medical}</p>
                      </div>
                    </div>
                  </div>

                  <div className="border-b pb-4">
                    <h4 className="text-sm font-medium text-gray-500 mb-2">EDUCATION</h4>
                    <div className="space-y-2">
                      <div>
                        <p className="text-xs text-gray-500">Highest Qualification</p>
                        <p className="text-sm font-medium">{selectedUser.qualification}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">University</p>
                        <p className="text-sm font-medium">{selectedUser.university}</p>
                      </div>
                    </div>
                  </div>

                  <div className=" pb-4">
                    <h4 className="text-sm font-medium text-gray-500 mb-2">EMPLOYMENT</h4>
                    <div className="space-y-2">
                      <div>
                        <p className="text-xs text-gray-500">Location</p>
                        <p className="text-sm font-medium">{selectedUser.location}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Job Types</p>
                        <p className="text-sm font-medium">{selectedUser.jobTypes.join(", ")}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Member Since</p>
                        <p className="text-sm font-medium">{selectedUser.joinedDate}</p>
                      </div>
                    </div>
                  </div>

                  {/* <div className="flex space-x-3 pt-2">
                    <button className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">
                      Message
                    </button>
                    <button className="px-4 py-2 border border-transparent rounded-md text-sm font-medium text-white bg-blue-600 hover:bg-blue-700">
                      View Full Profile
                    </button>
                  </div> */}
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