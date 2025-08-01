import React from 'react';
import { 
  HiOutlineGlobe, 
  HiOutlineBriefcase, 
  HiOutlinePlusCircle,
  HiOutlineChartBar
} from 'react-icons/hi';

const AdminDocumentation = () => {
  return (
    <div className=" max-w-6xl mx-auto">
    <div className='bg-gradient-to-r mb-3 from-amber-500 to-green-100 px-4 py-3 rounded-lg shadow-sm'>
        <h1 className="text-2xl font-bold text-white mb-1">Admin Panel Guide</h1>
        <p className="text-amber-50 text-sm">For New Administrators</p>
      </div>
     
      
      {/* Steps Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {/* Step 1 */}
        <div className="bg-orange-50 border-l-4 border-orange-500 p-4 rounded-r">
          <div className="flex items-center mb-2">
            <HiOutlineChartBar className="text-orange-600 text-xl mr-2" />
            <h3 className="font-medium text-gray-800">Dashboard</h3>
          </div>
          <p className="text-gray-700 text-sm">Monitor all job sources and posts at a glance</p>
        </div>
        
        {/* Step 2 */}
        <div className="bg-white border-l-4 border-gray-200 p-4 rounded-r">
          <div className="flex items-center mb-2">
            <HiOutlineGlobe className="text-gray-600 text-xl mr-2" />
            <h3 className="font-medium text-gray-800">Manage Sources</h3>
          </div>
          <p className="text-gray-700 text-sm">Add/edit government job portals</p>
        </div>
        
        {/* Step 3 */}
        <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded-r">
          <div className="flex items-center mb-2">
            <HiOutlineBriefcase className="text-green-600 text-xl mr-2" />
            <h3 className="font-medium text-gray-800">Job Posts</h3>
          </div>
          <p className="text-gray-700 text-sm">Track active government job listings</p>
        </div>
      </div>
      
      {/* Detailed Content */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
        {/* Dashboard Section */}
        <div className="border-b border-gray-100 p-4">
          <div className="flex items-center mb-2">
            <HiOutlineChartBar className="text-orange-500 text-xl mr-2" />
            <h2 className="font-semibold text-gray-800">Dashboard Overview</h2>
          </div>
          <p className="text-gray-700 text-sm mb-3">Your central hub for monitoring job sources and posts.</p>
          <div className="bg-orange-50 p-3 rounded text-sm">
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-white p-2 rounded shadow-xs">
                <p className="font-medium">Quick Stats</p>
                <p>Total job sources at a glance</p>
              </div>
              <div className="bg-white p-2 rounded shadow-xs">
                <p className="font-medium">Quick Actions</p>
                <p>Shortcuts to important functions</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Job Sources Section */}
        <div className="border-b border-gray-100 p-4">
          <div className="flex items-center mb-2">
            <HiOutlineGlobe className="text-gray-600 text-xl mr-2" />
            <h2 className="font-semibold text-gray-800">Job Sources Management</h2>
          </div>
          <p className="text-gray-700 text-sm mb-3">Manage all government job portals we track.</p>
          <div className="bg-white border border-gray-200 p-3 rounded text-sm">
            <div className="flex items-start mb-2">
              <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded mr-2">1</span>
              <p>View all tracked job portals (UPSC, SSC, etc.)</p>
            </div>
            <div className="flex items-start">
              <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded mr-2">2</span>
              <p>Add new sources with name and official URL</p>
            </div>
          </div>
        </div>
        
        {/* Job Posts Section */}
        <div className="p-4">
          <div className="flex items-center mb-2">
            <HiOutlineBriefcase className="text-green-500 text-xl mr-2" />
            <h2 className="font-semibold text-gray-800">Job Posts Monitoring</h2>
          </div>
          <p className="text-gray-700 text-sm mb-3">Track all active government job listings.</p>
          <div className="bg-green-50 p-3 rounded text-sm">
            <div className="flex items-center mb-1">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
              <p>Filter by organization (UPSC/SSC/State Govt)</p>
            </div>
            <div className="flex items-center mb-1">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
              <p>Sort by deadline date</p>
            </div>
            <div className="flex items-center">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
              <p>Quick view of important details</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Quick Tips */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
        <h3 className="font-medium text-gray-800 mb-2">Quick Tips</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
          <div className="bg-white p-3 rounded shadow-xs flex items-start">
            <span className="text-orange-500 mr-2">•</span>
            <p>Check sources weekly for updates</p>
          </div>
          <div className="bg-white p-3 rounded shadow-xs flex items-start">
            <span className="text-green-500 mr-2">•</span>
            <p>Mark expired job posts as inactive</p>
          </div>
          <div className="bg-white p-3 rounded shadow-xs flex items-start">
            <span className="text-blue-500 mr-2">•</span>
            <p>Add state government portals for regional coverage</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDocumentation;