import React, { useState, useEffect } from 'react';
import { 
  Building2, 
  MapPin, 
  Clock, 
  DollarSign, 
  Briefcase, 
  Calendar,
  Users,
  FileText,
  Search,
  Filter,
  Plus,
  Trash2,
  ClipboardCheck,
  Pencil
} from 'lucide-react';
import axios from 'axios';
import Cookies from 'js-cookie';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Link, useNavigate } from 'react-router-dom';
// Configure axios defaults for CSRF protection
axios.defaults.withCredentials = true;
axios.defaults.xsrfHeaderName = "X-XSRF-TOKEN";
axios.defaults.xsrfCookieName = "XSRF-TOKEN";

// Create an axios instance with base URL
const api = axios.create({
  baseURL: "http://localhost:8000",
  headers: {
    "X-Requested-With": "XMLHttpRequest",
    "Accept": "application/json",
  },
});

const JobDashboard = () => {
  const [activeTab, setActiveTab] = useState('posted');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterLocation, setFilterLocation] = useState('');
  const [postedJobs, setPostedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        // Fetch posted jobs from your Laravel backend
        const response = await axios.get('http://localhost:8000/api/jobs');
        setPostedJobs(response.data);
        console.log(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  const filteredJobs = (jobs) => {
    return jobs.filter(job => 
      job.job_type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company_name.toLowerCase().includes(searchTerm.toLowerCase())
    ).filter(job => 
      filterLocation === '' || job.location.toLowerCase().includes(filterLocation.toLowerCase())
    );
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this job?')) {
      try {
        // Get CSRF token from cookies
        const csrfToken = Cookies.get('XSRF-TOKEN');
        
        await api.delete(`/api/delete/${id}`, {
          headers: {
            'X-XSRF-TOKEN': csrfToken,
            'Accept': 'application/json',
          },
          withCredentials: true,
        });
        
        setPostedJobs(postedJobs.filter(job => job.id !== id));
        toast.success('Job deleted successfully!');
      } catch (error) {
        console.error('Error deleting job:', error);
        toast.error('Failed to delete job');
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading jobs...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center text-red-500">
          <p>Error loading jobs: {error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg">
        <div className="p-6 border-b">
          <h1 className="text-xl font-bold text-gray-800">Job Dashboard</h1>
        </div>
        
        <nav className="mt-6">
          <div className="px-6 mb-4">
            <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
              Job Management
            </h2>
          </div>
          
          <Link to="/dashboard" className="flex items-center w-full px-4 py-3 text-left text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
            <Briefcase className="mr-3 h-5 w-5 text-gray-500" />
            Posted Jobs
            <span className="ml-auto bg-gray-200 text-gray-700 text-xs px-2 py-1 rounded-full">
              {postedJobs.length}
            </span>
          </Link>
          <Link to="/jobs-submitted" className="flex items-center w-full px-4 py-3 text-left text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
            <ClipboardCheck className="mr-3 h-5 w-5 text-gray-500" />
            Jobs Submitted
            <span className="ml-auto bg-gray-200 text-gray-700 text-xs px-2 py-1 rounded-full">
              {postedJobs.filter(job => job.status === 'submitted').length}
            </span>
          </Link>
        </nav>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white shadow-sm border-b px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">Posted Jobs</h1>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center">
              <Plus className="mr-2 h-4 w-4" />
              <Link to="/addJob">Post New Job</Link>
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white px-6 py-4 border-b">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Search jobs or companies..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <select
                value={filterLocation}
                onChange={(e) => setFilterLocation(e.target.value)}
                className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
              >
                <option value="">All Locations</option>
                {Array.from(new Set(postedJobs.map(job => job.location)))
                  .map(location => (
                    <option key={location} value={location.toLowerCase()}>
                      {location}
                    </option>
                  ))}
              </select>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 p-6">
          <div className="grid gap-6">
            {filteredJobs(postedJobs).length > 0 ? (
              filteredJobs(postedJobs).map((job) => (
                <div key={job.id} className="bg-white rounded-lg shadow-sm border hover:shadow-md transition-shadow">
                  <div className="p-6">
                    <div className="flex items-start gap-4 mb-4">
                      {job.logo_url && (
                        <img 
                          src={job.logo_url} 
                          alt={`${job.company_name} logo`} 
                          className="w-16 h-16 object-contain rounded border p-1"
                        />
                      )}
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">{job.job_type}</h3>
                            <div className="flex items-center gap-4 text-sm text-gray-600">
                              <div className="flex items-center">
                                <Building2 className="mr-1 h-4 w-4" />
                                {job.company_name}
                              </div>
                              <div className="flex items-center">
                                <MapPin className="mr-1 h-4 w-4" />
                                {job.location}
                              </div>
                              <div className="flex items-center">
                                <Briefcase className="mr-1 h-4 w-4" />
                                {job.employee_type}
                              </div>
                            </div>
                          </div>
                          <span className="px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                            Active
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div className="flex items-center text-sm text-gray-600">
                        <Clock className="mr-2 h-4 w-4" />
                        <span>{job.experience}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <DollarSign className="mr-2 h-4 w-4" />
                        <span>{job.salary}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Calendar className="mr-2 h-4 w-4" />
                        <span>Posted: {formatDate(job.date_posted)}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Users className="mr-2 h-4 w-4" />
                        <span>Qualifications: {job.qualifications}</span>
                      </div>
                    </div>

                    <div className="mb-4">
                      <h4 className="text-sm font-medium text-gray-900 mb-1">Job Description</h4>
                      <p className="text-sm text-gray-600 line-clamp-2">{job.job_description}</p>
                    </div>

                    <div className="flex items-center justify-between">
                     
                      <div className="flex gap-2">
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate(`/editJob/${job.id}`, { state: { job } });
                          }}
                          className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                          title="Edit job"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(job.id);
                          }}
                          className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                          title="Delete job"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="bg-white rounded-lg shadow-sm border p-6 text-center">
                <p className="text-gray-500">No jobs found matching your criteria</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDashboard;