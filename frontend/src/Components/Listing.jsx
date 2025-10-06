import React from "react";
import { Link } from "react-router-dom";

function Listing() {
  const jobListings = [
    {
      id: 1,
      company: "Facebook",
      title: "Web Designer / Developer",
      type: "Full Time",
      location: "Australia",
      salary: "950 - 1100/mo",
      postedDays: "2 days ago",
      logo: "https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg"
    },
    {
      id: 2,
      company: "Google",
      title: "Frontend Developer",
      type: "Part Time",
      location: "Remote",
      salary: "1200 - 1500/mo",
      postedDays: "1 day ago",
      logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg"
    },
    {
      id: 3,
      company: "Microsoft",
      title: "UI/UX Designer",
      type: "Full Time",
      location: "USA",
      salary: "1000 - 1300/mo",
      postedDays: "3 days ago",
      logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg"
    }
  ];

  return (
    <div>
      {/* Load Boxicons */}
      <script src="https://unpkg.com/boxicons@2.1.4/dist/boxicons.js"></script>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-center mt-10 mb-10">
          Popular Job Listing
        </h1>
        <p className="text-center text-lg text-gray-600 max-w-[600px] mx-auto -mt-6 mb-8">
          Search all the open positions on the web. Get your own personalized
          salary estimate. Read reviews on over 30000+ companies worldwide.
        </p>
        
        <div className="space-y-4 max-w-4xl mx-auto">
          {jobListings.map((job) => (
            <div
              key={job.id}
              className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow duration-200"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  {/* Company Logo */}
                  <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center p-2">
                    <img 
                      src={job.logo} 
                      alt={job.company}
                      className="w-8 h-8 object-contain"
                    />
                  </div>
                  
                  {/* Job Details */}
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-1">
                      {job.title}
                    </h3>
                    <div className="flex items-center space-x-6 text-sm text-gray-500">
                      <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-medium">
                        {job.type}
                      </span>
                      <div className="flex items-center space-x-1">
                        <box-icon name='time' size='16px' color='#6b7280'></box-icon>
                        <span>{job.postedDays}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Right Side Info */}
                <div className="flex items-center space-x-6">
                  <div className="text-right">
                    <div className="flex items-center text-gray-600 mb-1">
                      <box-icon name='map' size='16px' color='#6b7280'></box-icon>
                      <span className="text-sm ml-1">{job.location}</span>
                    </div>
                    <div className="text-lg font-semibold text-gray-900">
                      {job.salary}
                    </div>
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="flex items-center space-x-3">
                    <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                      <box-icon name='bookmark' size='20px' color='#9ca3af'></box-icon>
                    </button>
                    <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                    <Link to="/jobs">
                      APPLY NOW
                    </Link>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Listing;