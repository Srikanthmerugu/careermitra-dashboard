import { NavLink } from 'react-router-dom';
import { useAuth } from '../Auth/AuthContext';
import {
  HiHome,
  HiFolder,
  HiDocumentText,
  HiPlusCircle,
  HiLogout
} from 'react-icons/hi';
import {
  RiGovernmentFill,
  RiFileList2Line
} from 'react-icons/ri';
import img from '../../assets/image.png';
import { FaUsers } from 'react-icons/fa';

export default function Sidebar({ isOpen, toggleSidebar }) {
  const { logout } = useAuth();

  return (
    <div className={`bg-gradient-to-b from-orange-50 to-orange-100 border-r border-gray-200 flex flex-col h-full transition-all duration-300 ${isOpen ? 'w-64' : 'w-20'}`}>
      {/* Logo Header */}
      <div className="p-4 border-b border-gray-200 bg-white flex items-center h-16">
        {isOpen ? (
          <img src={img} alt="CareerMitra Logo" className="h-10" />
        ) : (
          <div className="w-10 h-10 flex items-center justify-center">
            <img src={img} alt="CareerMitra_logo" className="h-8" />
          </div>
        )}
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto py-4 px-2 space-y-1">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `flex items-center p-3 mx-1 rounded-lg transition-all ${isActive ? 'bg-white text-orange-600 shadow-md' : 'text-gray-700 hover:bg-orange-50 hover:text-green-700'
            }`
          }
        >
          <HiHome className={`text-xl ${isOpen ? 'mr-3' : 'mx-auto'}`} />
          {isOpen && <span className="font-medium">Dashboard</span>}
        </NavLink>

        <NavLink
          to="/all-job-sources"
          className={({ isActive }) =>
            `flex items-center p-3 mx-1 rounded-lg transition-all ${isActive ? 'bg-white text-orange-600 shadow-md' : 'text-gray-700 hover:bg-orange-50 hover:text-green-700'
            }`
          }
        >
          <RiGovernmentFill className={`text-xl ${isOpen ? 'mr-3' : 'mx-auto'}`} />
          {isOpen && <span className="font-medium">Job Sources</span>}
        </NavLink>

        <NavLink
          to="/all-job-posts"
          className={({ isActive }) =>
            `flex items-center p-3 mx-1 rounded-lg transition-all ${isActive ? 'bg-white text-orange-600 shadow-md' : 'text-gray-700 hover:bg-orange-50 hover:text-green-700'
            }`
          }
        >
          <RiFileList2Line className={`text-xl ${isOpen ? 'mr-3' : 'mx-auto'}`} />
          {isOpen && <span className="font-medium">Job Posts</span>}
          {/* <sapn className="text-xs bg-red-500 rounded-full p-1 text-white ml-8">11</sapn> */}
        </NavLink>

        <NavLink
          to="/create-job-source"
          className={({ isActive }) =>
            `flex items-center p-3 mx-1 rounded-lg transition-all ${isActive ? 'bg-white text-orange-600 shadow-md' : 'text-gray-700 hover:bg-orange-50 hover:text-green-700'
            }`
          }
        >
          <HiPlusCircle className={`text-xl ${isOpen ? 'mr-3' : 'mx-auto'}`} />
          {isOpen && <span className="font-medium">Create Source</span>}
        </NavLink>



        <NavLink
          to="/user-data"
          className={({ isActive }) =>
            `flex items-center p-3 mx-1 rounded-lg transition-all ${isActive ? 'bg-white text-orange-600 shadow-md' : 'text-gray-700 hover:bg-orange-50 hover:text-green-700'
            }`
          }
        >
          <FaUsers className={`text-xl ${isOpen ? 'mr-3' : 'mx-auto'}`} />
          {isOpen && <span className="font-medium">Users Data</span>}
        </NavLink>


        <NavLink
          to="/application-cout"
          className={({ isActive }) =>
            `flex items-center p-3 mx-1 rounded-lg transition-all ${isActive ? 'bg-white text-orange-600 shadow-md' : 'text-gray-700 hover:bg-orange-50 hover:text-green-700'
            }`
          }
        >
          <FaUsers className={`text-xl ${isOpen ? 'mr-3' : 'mx-auto'}`} />
          {isOpen && <span className="font-medium">Application Track</span>}
        </NavLink>





      </div>

      {/* Logout Button */}
      <div className="p-4 border-t border-gray-200">
        <button
          onClick={logout}
          className="flex items-center justify-start p-3 w-full rounded-lg bg-orange-500 text-orange-50 hover:bg-orange-50 hover:text-green-700 transition-all"
        >
          <HiLogout className={`text-xl ${isOpen ? 'mr-3' : ''}`} />
          {isOpen && <span className="font-medium">Logout</span>}
        </button>
      </div>
    </div>
  );
}