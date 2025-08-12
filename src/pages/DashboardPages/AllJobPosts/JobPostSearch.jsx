import React from 'react';

const JobPostSearch = ({ 
  searchTitle, 
  setSearchTitle, 
  searchQualifications, 
  setSearchQualifications, 
  searchDate, 
  setSearchDate,
  searchApplyLink,
  setSearchApplyLink,
  handleSearch,
  handleReset 
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 md:p-6 mb-6">
      <form onSubmit={handleSearch} className="flex flex-col gap-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
            <input
              type="text"
              placeholder="Search by title..."
              className="pl-4 pr-4 py-2 w-full outline-none border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              value={searchTitle}
              onChange={(e) => setSearchTitle(e.target.value)}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Qualifications</label>
            <input
              type="text"
              placeholder="Search by qualifications..."
              className="pl-4 pr-4 py-2 w-full outline-none border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              value={searchQualifications}
              onChange={(e) => setSearchQualifications(e.target.value)}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
            <input
              type="date"
              className="pl-4 pr-4 py-2 w-full outline-none border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              value={searchDate}
              onChange={(e) => setSearchDate(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Apply Link</label>
            <input
              type="text"
              placeholder="Search by apply link..."
              className="pl-4 pr-4 py-2 w-full outline-none border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              value={searchApplyLink}
              onChange={(e) => setSearchApplyLink(e.target.value)}
            />
          </div>
        </div>
        
        <div className="flex gap-2">
          <button
            type="submit"
            className="px-4 py-2 bg-orange-400 text-white rounded-lg hover:bg-orange-500 transition-colors"
          >
            Search
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
};

export default JobPostSearch;