import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { FileText, Package, Users, Phone, Cpu, Zap, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import Box from "@mui/material/Box";
import {
  SignInButton,
  SignUpButton,
  UserButton,
  useUser,
} from "@clerk/clerk-react";

import {
  Building2,
  User,
  MapPin,
  Monitor,
  GraduationCap,
  DollarSign,
  Calendar,
  ChevronRight,
  Loader2,
} from "lucide-react";
import { Button } from "@mui/material";

const JobsDetail = () => {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { isSignedIn } = useUser();

  useEffect(() => {
    const fetchJob = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          `http://localhost:8000/api/jobs/${id}`
        );
        setJob(response.data);
      } catch (error) {
        console.error("Error fetching job:", error);
        setError("Failed to load job details. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchJob();
  }, [id]);

  const InfoItem = ({ icon: Icon, label, value, isLink = false }) => (
    <div className="mb-6">
      <div className="flex items-center space-x-3 mb-2">
        <div className="p-2 bg-gray-100 rounded-lg">
          <Icon className="w-5 h-5 text-gray-600" />
        </div>
        <div>
          <p className="text-sm font-semibold text-gray-900">{label}:</p>
        </div>
      </div>
      <div className="ml-12">
        <p
          className={`text-sm ${
            isLink
              ? "text-blue-500 hover:text-blue-700 cursor-pointer"
              : "text-gray-600"
          }`}
        >
          {value || "Not specified"}
        </p>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto p-6">
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <Loader2 className="w-8 h-8 animate-spin text-blue-600 mx-auto mb-4" />
            <p className="text-gray-600">Loading job details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto p-6">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="p-8 text-center">
            <div className="text-red-600 mb-4">
              <svg
                className="w-16 h-16 mx-auto"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Error Loading Job
            </h2>
            <p className="text-gray-600 mb-6">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="max-w-7xl mx-auto p-6">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Job Not Found
            </h2>
            <p className="text-gray-600">
              The job you're looking for doesn't exist or has been removed.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const responsibilities = job.responsibilities_duties
    ? job.responsibilities_duties
        .split(".")
        .filter((item) => item.trim())
        .map((s) => s.trim() + ".")
    : [];

  const HandleApply = (id) => {
    navigate(`/jobApplication/${id}`);
  };

  return (
    <div className="max-w-7xl mx-auto p-6 bg-gray-50 min-h-screen">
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
            <Link
              to="/"
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              Home
            </Link>
            <Link
              to="/jobs"
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              Jobs
            </Link>
            <Link
              to="/contact"
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              Contact Us
            </Link>
            <Link
              to="/about"
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              About Us
            </Link>
          </nav>

          {/* Right Side */}
          <div className="flex items-center space-x-4">
            {/* Login / Sign Up */}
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
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-10">
        {/* Left Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm p-6 sticky top-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">
              Job Information
            </h2>

            <InfoItem
              icon={Building2}
              label="Company Name"
              value={job.company_name}
              isLink={true}
            />
            <InfoItem
              icon={User}
              label="Employee Type"
              value={job.employee_type}
            />
            <InfoItem
              icon={MapPin}
              label="Location"
              value={job.location}
              isLink={true}
            />
            <InfoItem icon={Monitor} label="Job Type" value={job.job_type} />
            <InfoItem
              icon={GraduationCap}
              label="Experience"
              value={job.experience}
            />
            <InfoItem
              icon={GraduationCap}
              label="Qualifications"
              value={job.qualifications}
            />
            <InfoItem icon={DollarSign} label="Salary" value={job.salary} />
            <InfoItem
              icon={Calendar}
              label="Date Posted"
              value={
                job.date_posted
                  ? new Date(job.date_posted)
                      .toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })
                      .replace(/(\d+) (\w+) (\d+)/, "$1th $2, $3")
                  : "N/A"
              }
            />
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm p-8">
            {/* Description */}
            <div className="mb-12">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Job Description:
              </h2>
              <p className="text-gray-600 leading-relaxed">
                {job.job_description}
              </p>
            </div>

            {/* Responsibilities */}
            <div className="mb-12">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Responsibilities and Duties:
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                It sometimes makes sense to select texts containing the various
                letters and symbols specific to the output language.
              </p>
              <div className="space-y-3">
                {responsibilities.map((res, idx) => (
                  <div key={idx} className="flex items-start space-x-3">
                    <ChevronRight className="w-4 h-4 text-blue-500 mt-1 flex-shrink-0" />
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {res}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Requirements */}
            {job.required_skills && (
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-6">
                  Requirements:
                </h2>
                <p className="text-gray-600 whitespace-pre-line leading-relaxed">
                  {job.required_skills}
                </p>
              </div>
            )}
            <Button
              variant="contained"
              color="primary"
              className="w-full"
              sx={{ mt: 6 }}
              onClick={() => {
                HandleApply(id);
              }}
            >
              Apply
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobsDetail;
