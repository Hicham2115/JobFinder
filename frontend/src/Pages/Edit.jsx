import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import Cookies from 'js-cookie';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { 
  Briefcase, 
  DollarSign, 
  MapPin, 
  FileText, 
  X, 
  Calendar, 
  Save, 
  ArrowLeft,
  CheckCircle,
  XCircle
} from 'lucide-react';

// Configure axios defaults for CSRF protection
const api = axios.create({
  baseURL: 'http://localhost:8000',
  withCredentials: true,
  headers: {
    'X-Requested-With': 'XMLHttpRequest',
    'Accept': 'application/json',
  },
});

function Edit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  
  // Initialize form data with empty values
  const [formData, setFormData] = useState({
    company_name: '',
    employee_type: '',
    location: '',
    job_type: '',
    experience: '',
    qualifications: '',
    salary: '',
    date_posted: new Date().toISOString().split('T')[0],
    job_description: '',
    responsibilities_duties: '',
    required_skills: '',
    logo_url: ''
  });

  // Fetch job data when component mounts
  useEffect(() => {
    const fetchJob = async () => {
      try {
        const response = await api.get(`/api/jobs/${id}`);
        setFormData({
          ...response.data,
          // Ensure date is in the correct format for date input
          date_posted: response.data.date_posted.split('T')[0]
        });
      } catch (error) {
        console.error('Error fetching job:', error);
        toast.error('Failed to load job data');
      }
    };

    // If we have job data in location state, use it (for better UX)
    if (location.state?.job) {
      setFormData({
        ...location.state.job,
        date_posted: location.state.job.date_posted.split('T')[0]
      });
    } else {
      fetchJob();
    }
  }, [id, location.state]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when field is edited
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: null
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.company_name) newErrors.company_name = 'Company name is required';
    if (!formData.employee_type) newErrors.employee_type = 'Employee type is required';
    if (!formData.location) newErrors.location = 'Location is required';
    if (!formData.job_type) newErrors.job_type = 'Job type is required';
    if (!formData.experience) newErrors.experience = 'Experience is required';
    if (!formData.qualifications) newErrors.qualifications = 'Qualifications are required';
    if (!formData.salary) {
      newErrors.salary = 'Salary is required';
    } else if (isNaN(formData.salary)) {
      newErrors.salary = 'Salary must be a number';
    }
    if (!formData.job_description) newErrors.job_description = 'Job description is required';
    if (!formData.responsibilities_duties) newErrors.responsibilities_duties = 'Responsibilities are required';
    if (!formData.required_skills) newErrors.required_skills = 'Required skills are needed';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast.error('Please fix the errors in the form');
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      const csrfToken = Cookies.get('XSRF-TOKEN');
      
      const response = await api.put(`/api/edit/${id}`, formData, {
        headers: {
          'X-XSRF-TOKEN': csrfToken,
          'Content-Type': 'application/json',
        },
      });
      
      toast.success('Job updated successfully!', {
        icon: <CheckCircle className="text-green-500" />,
      });
      navigate('/jobDashboard');
    } catch (error) {
      console.error('Error updating job:', error);
      const errorMessage = error.response?.data?.message || 'Failed to update job';
      toast.error(errorMessage, {
        icon: <XCircle className="text-red-500" />,
      });
      
      // Handle validation errors from the server
      if (error.response?.data?.errors) {
        setErrors(error.response.data.errors);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-4"
          >
            <ArrowLeft className="mr-2 h-5 w-5" />
            Back to Dashboard
          </button>
          <h1 className="text-2xl font-bold text-gray-900">Edit Job Posting</h1>
          <p className="mt-1 text-sm text-gray-500">
            Update the job details below
          </p>
        </div>
        
        <div className="bg-white shadow rounded-lg p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Company Name */}
            <div>
              <label htmlFor="company_name" className="block text-sm font-medium text-gray-700 mb-1">
                Company Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="company_name"
                name="company_name"
                value={formData.company_name}
                onChange={handleChange}
                className={`block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm ${errors.company_name ? 'border-red-300' : 'border'}`}
                placeholder="Enter company name"
              />
              {errors.company_name && <p className="mt-1 text-sm text-red-600">{errors.company_name}</p>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Employee Type */}
              <div>
                <label htmlFor="employee_type" className="block text-sm font-medium text-gray-700 mb-1">
                  Employee Type <span className="text-red-500">*</span>
                </label>
                <select
                  id="employee_type"
                  name="employee_type"
                  value={formData.employee_type}
                  onChange={handleChange}
                  className={`block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm ${errors.employee_type ? 'border-red-300' : 'border'}`}
                >
                  <option value="">Select employee type</option>
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Contract">Contract</option>
                  <option value="Internship">Internship</option>
                  <option value="Temporary">Temporary</option>
                </select>
                {errors.employee_type && <p className="mt-1 text-sm text-red-600">{errors.employee_type}</p>}
              </div>

              {/* Job Type */}
              <div>
                <label htmlFor="job_type" className="block text-sm font-medium text-gray-700 mb-1">
                  Job Type <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="job_type"
                  name="job_type"
                  value={formData.job_type}
                  onChange={handleChange}
                  className={`block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm ${errors.job_type ? 'border-red-300' : 'border'}`}
                  placeholder="e.g. Software Engineer"
                />
                {errors.job_type && <p className="mt-1 text-sm text-red-600">{errors.job_type}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Location */}
              <div>
                <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">
                  Location <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <MapPin className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    className={`pl-10 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm ${errors.location ? 'border-red-300' : 'border'}`}
                    placeholder="e.g. New York, NY"
                  />
                </div>
                {errors.location && <p className="mt-1 text-sm text-red-600">{errors.location}</p>}
              </div>

              {/* Experience */}
              <div>
                <label htmlFor="experience" className="block text-sm font-medium text-gray-700 mb-1">
                  Experience <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="experience"
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  className={`block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm ${errors.experience ? 'border-red-300' : 'border'}`}
                  placeholder="e.g. 2-5 years"
                />
                {errors.experience && <p className="mt-1 text-sm text-red-600">{errors.experience}</p>}
              </div>
            </div>

            {/* Salary */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="salary" className="block text-sm font-medium text-gray-700 mb-1">
                  Salary <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <DollarSign className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="number"
                    id="salary"
                    name="salary"
                    value={formData.salary}
                    onChange={handleChange}
                    className={`pl-10 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm ${errors.salary ? 'border-red-300' : 'border'}`}
                    placeholder="e.g. 75000"
                    min="0"
                    step="0.01"
                  />
                </div>
                {errors.salary && <p className="mt-1 text-sm text-red-600">{errors.salary}</p>}
              </div>

              {/* Date Posted */}
              <div>
                <label htmlFor="date_posted" className="block text-sm font-medium text-gray-700 mb-1">
                  Date Posted
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Calendar className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="date"
                    id="date_posted"
                    name="date_posted"
                    value={formData.date_posted}
                    onChange={handleChange}
                    className={`pl-10 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border`}
                  />
                </div>
              </div>
            </div>

            {/* Qualifications */}
            <div>
              <label htmlFor="qualifications" className="block text-sm font-medium text-gray-700 mb-1">
                Qualifications <span className="text-red-500">*</span>
              </label>
              <textarea
                id="qualifications"
                name="qualifications"
                rows={3}
                value={formData.qualifications}
                onChange={handleChange}
                className={`block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm ${errors.qualifications ? 'border-red-300' : 'border'}`}
                placeholder="List required qualifications (one per line)"
              />
              {errors.qualifications && <p className="mt-1 text-sm text-red-600">{errors.qualifications}</p>}
            </div>

            {/* Job Description */}
            <div>
              <label htmlFor="job_description" className="block text-sm font-medium text-gray-700 mb-1">
                Job Description <span className="text-red-500">*</span>
              </label>
              <textarea
                id="job_description"
                name="job_description"
                rows={4}
                value={formData.job_description}
                onChange={handleChange}
                className={`block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm ${errors.job_description ? 'border-red-300' : 'border'}`}
                placeholder="Describe the job in detail..."
              />
              {errors.job_description && <p className="mt-1 text-sm text-red-600">{errors.job_description}</p>}
            </div>

            {/* Responsibilities & Duties */}
            <div>
              <label htmlFor="responsibilities_duties" className="block text-sm font-medium text-gray-700 mb-1">
                Responsibilities & Duties <span className="text-red-500">*</span>
              </label>
              <textarea
                id="responsibilities_duties"
                name="responsibilities_duties"
                rows={4}
                value={formData.responsibilities_duties}
                onChange={handleChange}
                className={`block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm ${errors.responsibilities_duties ? 'border-red-300' : 'border'}`}
                placeholder="List the main responsibilities and duties..."
              />
              {errors.responsibilities_duties && (
                <p className="mt-1 text-sm text-red-600">{errors.responsibilities_duties}</p>
              )}
            </div>

            {/* Required Skills */}
            <div>
              <label htmlFor="required_skills" className="block text-sm font-medium text-gray-700 mb-1">
                Required Skills <span className="text-red-500">*</span>
              </label>
              <textarea
                id="required_skills"
                name="required_skills"
                rows={3}
                value={formData.required_skills}
                onChange={handleChange}
                className={`block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm ${errors.required_skills ? 'border-red-300' : 'border'}`}
                placeholder="List required technical and soft skills..."
              />
              {errors.required_skills && (
                <p className="mt-1 text-sm text-red-600">{errors.required_skills}</p>
              )}
            </div>

            {/* Logo URL */}
            <div>
              <label htmlFor="logo_url" className="block text-sm font-medium text-gray-700 mb-1">
                Company Logo URL (optional)
              </label>
              <input
                type="url"
                id="logo_url"
                name="logo_url"
                value={formData.logo_url || ''}
                onChange={handleChange}
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border"
                placeholder="https://example.com/logo.png"
              />
            </div>

            {/* Form Actions */}
            <div className="pt-4 border-t border-gray-200">
              <div className="flex justify-between">
                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  <ArrowLeft className="-ml-1 mr-2 h-4 w-4" />
                  Cancel
                </button>
                <div className="space-x-3">
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm('Are you sure you want to discard your changes?')) {
                        navigate('/jobDashboard');
                      }
                    }}
                    className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    <X className="-ml-1 mr-2 h-4 w-4" />
                    Discard Changes
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center px-6 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Updating...
                      </>
                    ) : (
                      <>
                        <Save className="-ml-1 mr-2 h-4 w-4" />
                        Update Job
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Edit;