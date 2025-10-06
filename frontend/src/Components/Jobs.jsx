import { Button } from "@mui/material";
import { Link } from "react-router-dom";
import Box from "@mui/material/Box";
import {
  SignInButton,
  SignUpButton,
  UserButton,
  useUser,
} from "@clerk/clerk-react";
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Jobs() {
  const navigate = useNavigate();
  const { isSignedIn } = useUser();
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [jobTypeFilter, setJobTypeFilter] = useState("");

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await axios.get("http://localhost:8000/api/jobs");
        setJobs(response.data);
        setFilteredJobs(response.data); // Initialize filtered jobs with all jobs
      } catch (error) {
        console.error("Error fetching jobs:", error);
      }
    };
    fetchJobs();
  }, []);

  useEffect(() => {
    // Filter jobs whenever search criteria change
    const filtered = jobs.filter((job) => {
      const matchesSearch =
        job.job_type.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.company_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.job_description.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesLocation =
        locationFilter === "" ||
        job.location.toLowerCase().includes(locationFilter.toLowerCase());

      const matchesJobType =
        jobTypeFilter === "" ||
        job.employee_type.toLowerCase().includes(jobTypeFilter.toLowerCase());

      return matchesSearch && matchesLocation && matchesJobType;
    });

    setFilteredJobs(filtered);
  }, [searchTerm, locationFilter, jobTypeFilter, jobs]);

  const getTypeColor = (type) => {
    switch (type) {
      case "Full Time":
        return "bg-blue-100 text-blue-700";
      case "Part Time":
        return "bg-green-100 text-green-700";
      case "Remote":
        return "bg-yellow-100 text-yellow-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getLocationColor = (location) => {
    switch (location) {
      case "Australia":
        return "bg-purple-100 text-purple-700";
      case "Russia":
        return "bg-red-100 text-red-700";
      case "Germany":
        return "bg-green-100 text-green-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const handleSearch = (e) => {
    e.preventDefault(); // Prevent form submission if needed
    // The filtering is already handled by the useEffect above
  };
  const handleJobClick = (jobId) => {
    navigate(`/jobsDetail/${jobId}`);
  };
  

  return (
    <div className="min-h-screen bg-gray-50">
      <link
        href="https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css"
        rel="stylesheet"
      />

      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">J</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">JOBNA</span>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <Link to="/" className="text-gray-700 hover:text-blue-600">
                Home
              </Link>
              <Link to="/jobs" className="text-gray-700 hover:text-blue-600">
                Jobs
              </Link>
              <Link to="/contact" className="text-gray-700 hover:text-blue-600">
                Contact Us
              </Link>
              <Link to="/about" className="text-gray-700 hover:text-blue-600">
                About Us
              </Link>
            </nav>

            {/* Auth */}
            <Box
              sx={{
                flexGrow: 0,
                display: "flex",
                gap: 2,
                alignItems: "center",
              }}
            >
              {isSignedIn ? (
                <UserButton afterSignOutUrl="/" />
              ) : (
                <>
                  <SignInButton>
                    <Button
                      variant="outlined"
                      color="inherit"
                      sx={{ textTransform: "none" }}
                    >
                      Login
                    </Button>
                  </SignInButton>
                  <SignUpButton>
                    <Button
                      variant="contained"
                      color="primary"
                      sx={{ textTransform: "none" }}
                    >
                      Sign Up
                    </Button>
                  </SignUpButton>
                </>
              )}
            </Box>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section
        className="py-16"
        style={{
          height: "50vh",
          backgroundImage:
            'url("https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1920&auto=format&fit=crop&q=100")',
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <form
              onSubmit={handleSearch}
              className="grid grid-cols-1 md:grid-cols-4 gap-4"
            >
              <div className="relative">
                <i className="bx bx-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
                <input
                  type="text"
                  placeholder="Search your keywords"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="relative">
                <i className="bx bx-map absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
                <select
                  className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  value={locationFilter}
                  onChange={(e) => setLocationFilter(e.target.value)}
                >
                  <option value="">All Locations</option>
                  <option value="Australia">Australia</option>
                  <option value="Russia">Russia</option>
                  <option value="Germany">Germany</option>
                  <option value="China">China</option>
                  <option value="USA">USA</option>
                  <option value="Sweden">Sweden</option>
                </select>
              </div>
              <div className="relative">
                <i className="bx bx-briefcase absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
                <select
                  className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  value={jobTypeFilter}
                  onChange={(e) => setJobTypeFilter(e.target.value)}
                >
                  <option value="">All Job Types</option>
                  <option value="Full Time">Full Time</option>
                  <option value="Part Time">Part Time</option>
                  <option value="Contract">Contract</option>
                </select>
              </div>
              <button
                type="submit"
                className="bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700"
              >
                SEARCH
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Job Listings */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredJobs.map((job) => (
              <div
                key={job.id}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow"
              >
                {/* Logo + Icons */}
                <div className="flex justify-between items-start mb-4">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center p-2`}
                    style={{ backgroundColor: job.bgColor || "#F0F0F0" }}
                  >
                    <img
                      src={job.logo_url}
                      alt={job.company_name}
                      className="w-8 h-8 object-contain"
                    />
                  </div>
                  <div className="flex space-x-2">
                    <button className="text-gray-300 hover:text-gray-500">
                      <i className="bx bx-heart text-lg"></i>
                    </button>
                    <button className="text-gray-300 hover:text-gray-500">
                      <i className="bx bx-bookmark text-lg"></i>
                    </button>
                    <button className="text-blue-500 hover:text-blue-600">
                      <i className="bx bx-share-alt text-lg"></i>
                    </button>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-gray-900">
                  {job.company_name}
                </h3>
                <h4 className="text-xl font-bold text-gray-800 mb-3">
                  {job.job_type}
                </h4>

                {/* Description */}
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                  {job.job_description}
                </p>

                {/* Tags */}
                <div className="flex gap-2 flex-wrap">
                  <span
                    className={`text-sm px-3 py-1 rounded-full ${getTypeColor(
                      job.employee_type
                    )}`}
                  >
                    {job.employee_type}
                  </span>
                  <span
                    className={`text-sm px-3 py-1 rounded-full ${getLocationColor(
                      job.location
                    )}`}
                  >
                    {job.location}
                  </span>
                  <span className="text-sm px-3 py-1 bg-gray-100 text-gray-700 rounded-full">
                    {job.salary}
                  </span>
                </div>
                  <Button
                    variant="contained"
                    color="primary"
                    sx={{ marginTop: "1rem" }}
                    onClick={() => handleJobClick(job.id)}
                  >
                    View Details
                  </Button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Jobs;
