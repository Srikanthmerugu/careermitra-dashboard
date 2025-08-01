import { useState, useRef, useEffect } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { FaUserCircle } from 'react-icons/fa';

export default function Navbar({ toggleSidebar, isSidebarOpen }) {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="bg-white shadow-sm z-40 ">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex  items-center space-x-4">
          <button
            onClick={toggleSidebar}
            className="p-2 rounded-full hover:bg-gray-100 text-orange-600"
          >
            {isSidebarOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
          <h1 className="text-lg font-bold text-orange-400">Welcome to CareerMitra Dashboard</h1>
        </div>

        {/* <div className="flex items-center space-x-4">
          <div className="relative" ref={profileRef}>
            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center space-x-2 p-2 bg-orange-500 rounded-md hover:bg-orange-300"
            >
              <FaUserCircle className="text-2xl text-white" />
            </button>
            
            {isProfileOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 z-50 border border-gray-200">
                <p className="w-full text-left px-4 py-2 hover:bg-orange-50 hover:text-orange-600">
                </p>
                <p className="w-full text-left px-4 py-2 hover:bg-orange-50 hover:text-orange-600">
                  Settings
                </p>
              </div>
            )}
          </div>
        </div> */}
      </div>
    </header>
  );
}