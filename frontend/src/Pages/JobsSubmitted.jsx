import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, Clock, CheckCircle, XCircle } from 'lucide-react';
import axios from 'axios';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const JobsSubmitted = () => {
  const [submittedJobs, setSubmittedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  
  // Debug state to force re-render
  const [debugInfo, setDebugInfo] = useState({});

  useEffect(() => {
    const fetchSubmittedJobs = async () => {
      console.log('Starting to fetch submitted jobs...');
      try {
        const response = await axios.get('http://localhost:8000/api/submits');
        
        // Debug info
        const debugData = {
          responseStatus: response.status,
          responseData: response.data,
          isArray: Array.isArray(response.data),
          dataType: typeof response.data,
          timestamp: new Date().toISOString()
        };
        setDebugInfo(debugData);
        console.log('Debug Info:', debugData);
        
        // Handle different response formats
        let jobsData = [];
        if (Array.isArray(response.data)) {
          jobsData = response.data;
        } else if (response.data && Array.isArray(response.data.data)) {
          jobsData = response.data.data; // Laravel paginated response
        } else if (response.data && typeof response.data === 'object') {
          jobsData = Object.values(response.data); // Convert object to array
        }
        
        console.log('Setting jobs data:', jobsData);
        setSubmittedJobs(jobsData);
        setLoading(false);
      } catch (err) {
        console.error('Fetch error:', err);
        setError(err.message || 'Failed to load jobs');
        setLoading(false);
      }
    };

    fetchSubmittedJobs();
  }, []);

  // Debug effect to log state changes
  useEffect(() => {
    console.log('Jobs state updated:', {
      count: submittedJobs.length,
      firstJob: submittedJobs[0],
      allJobs: submittedJobs
    });
  }, [submittedJobs]);

  // Debug log current state
  console.log('Current state:', { submittedJobs, searchTerm, filterStatus });
  
  // Filter job applications based on search and status
  const filteredApplications = useMemo(() => {
    console.log('Filtering applications with:', { searchTerm, filterStatus });
    const applications = Array.isArray(submittedJobs) ? submittedJobs : [];
    console.log('Applications to filter:', applications);
    
    return applications.filter(app => {
      if (!app) return false;
      
      const searchLower = searchTerm.toLowerCase().trim();
      const matchesSearch = 
        searchLower === '' ||
        (app.first_name?.toLowerCase().includes(searchLower)) ||
        (app.last_name?.toLowerCase().includes(searchLower)) ||
        (app.email?.toLowerCase().includes(searchLower)) ||
        (app.job_id?.toString().includes(searchLower));
      
      // Since we don't have status in the data, we'll always match status for now
      const matchesStatus = filterStatus === 'all';
      
      const shouldInclude = matchesSearch && matchesStatus;
      if (shouldInclude) {
        console.log('Including application:', { 
          id: app.id, 
          name: `${app.first_name} ${app.last_name}`,
          email: app.email,
          jobId: app.job_id,
          matchesSearch,
          matchesStatus
        });
      }
      
      return shouldInclude;
    });
  }, [submittedJobs, searchTerm, filterStatus]);
  
  console.log('Filtered applications:', filteredApplications);

  const getStatusBadge = (status) => {
    if (!status) {
      return (
        <span className="px-2 py-1 text-xs font-semibold bg-gray-100 text-gray-800 rounded-full flex items-center">
          <Clock className="h-3 w-3 mr-1" /> Unknown
        </span>
      );
    }
    
    switch (status.toLowerCase()) {
      case 'approved':
        return (
          <span className="px-2 py-1 text-xs font-semibold bg-green-100 text-green-800 rounded-full flex items-center">
            <CheckCircle className="h-3 w-3 mr-1" /> Approved
          </span>
        );
      case 'rejected':
        return (
          <span className="px-2 py-1 text-xs font-semibold bg-red-100 text-red-800 rounded-full flex items-center">
            <XCircle className="h-3 w-3 mr-1" /> Rejected
          </span>
        );
      case 'pending':
      default:
        return (
          <span className="px-2 py-1 text-xs font-semibold bg-yellow-100 text-yellow-800 rounded-full flex items-center">
            <Clock className="h-3 w-3 mr-1" /> Pending
          </span>
        );
    }
  };

  // Render loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-2xl text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-700">Loading submitted jobs...</p>
          {debugInfo.timestamp && (
            <p className="text-xs text-gray-500 mt-2">
              Last updated: {new Date(debugInfo.timestamp).toLocaleTimeString()}
            </p>
          )}
        </div>
      </div>
    );
  }

  // Render error state
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-2xl text-center">
          <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-4">
            <p className="font-medium">Error loading jobs</p>
            <p className="text-sm">{error}</p>
          </div>
          <button 
            onClick={() => window.location.reload()}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Try Again
          </button>
          {debugInfo.timestamp && (
            <div className="mt-4 p-3 bg-gray-50 rounded text-left text-xs">
              <p className="font-mono">Debug Info:</p>
              <pre className="mt-1 overflow-auto max-h-40">
                {JSON.stringify(debugInfo, null, 2)}
              </pre>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-8">
          {/* Header */}
          <div className="px-6 py-5 border-b border-gray-200">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <div className="mb-4 sm:mb-0">
                <h1 className="text-2xl font-bold text-gray-900">Submitted Jobs</h1>
                <p className="mt-1 text-sm text-gray-500">
                  View and manage all your submitted job applications
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-4 w-4 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    placeholder="Search jobs..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="relative">
                  <select
                    className="appearance-none bg-white border border-gray-300 text-gray-700 py-2 pl-3 pr-8 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-sm"
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                  >
                    <option value="all">All Status</option>
                    <option value="pending">Pending</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                      <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Applications List */}
          <div className="bg-white overflow-hidden">
            {/* Debug info - remove in production */}
            <div className="bg-gray-50 p-4 border-b">
              <div className="text-xs text-gray-500 font-mono">
                Showing {filteredApplications.length} of {submittedJobs.length} applications
              </div>
            </div>
            
            {filteredApplications.length === 0 ? (
              <div className="text-center py-12">
                <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-900">No applications found</h3>
                <p className="mt-1 text-sm text-gray-500">
                  {searchTerm || filterStatus !== 'all' 
                    ? 'Try adjusting your search criteria.'
                    : 'There are no submitted applications at the moment.'}
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-gray-200">
                {filteredApplications.map((app) => (
                  <li key={app.id} className="hover:bg-gray-50 transition-colors border-b border-gray-100">
                    <div className="px-6 py-6">
                      <div className="flex flex-col space-y-4">
                        <div className="flex items-start justify-between">
                          <div className="flex items-start space-x-4">
                            <div className="h-14 w-14 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600 text-2xl font-bold">
                              {app.first_name?.charAt(0) || 'A'}
                            </div>
                            <div className="flex-1">
                              <h3 className="text-xl font-semibold text-gray-900">
                                {app.first_name} {app.last_name}
                              </h3>
                              <div className="flex items-center mt-1 text-gray-600">
                                <a href={`mailto:${app.email}`} className="hover:text-blue-600">
                                  {app.email}
                                </a>
                                {app.phone && (
                                  <>
                                    <span className="mx-2 text-gray-400">•</span>
                                    <a href={`tel:${app.phone.replace(/[^0-9+]/g, '')}`} className="hover:text-blue-600">
                                      {app.phone}
                                    </a>
                                  </>
                                )}
                              </div>
                              <div className="flex flex-wrap gap-2 mt-2">
                                <span className="px-2.5 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                                  Job ID: {app.job_id}
                                </span>
                                <span className="px-2.5 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                                  Applied on: {new Date(app.created_at).toLocaleDateString()}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        {app.cover_letter && (
                          <div className="mt-2">
                            <h4 className="text-sm font-medium text-gray-900 mb-1">Cover Letter</h4>
                            <p className="text-gray-600 text-sm">
                              {app.cover_letter}
                            </p>
                          </div>
                        )}
                        
                        {app.address && (
                          <div className="mt-2">
                            <h4 className="text-sm font-medium text-gray-900 mb-1">Address</h4>
                            <p className="text-gray-600 text-sm">
                              {app.address}
                            </p>
                          </div>
                        )}
                        
                        <div className="flex justify-between items-center mt-3 pt-3 border-t border-gray-100">
                          <div className="text-sm text-gray-500">
                            <span>Applied: {new Date(app.created_at).toLocaleString()}</span>
                          </div>
                          <div className="flex space-x-2">
                            
                    
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobsSubmitted;
