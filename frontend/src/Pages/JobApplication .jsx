import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Cookies from "js-cookie";
import {
  SignInButton,
  SignUpButton,
  UserButton,
  useUser,
} from "@clerk/clerk-react";
import { Link } from "react-router-dom";
import Box from "@mui/material/Box";
import { Button } from "@mui/material";

// Configure axios defaults for CSRF protection
axios.defaults.withCredentials = true;
axios.defaults.xsrfHeaderName = "X-XSRF-TOKEN";
axios.defaults.xsrfCookieName = "XSRF-TOKEN";

// Create an axios instance with base URL
const api = axios.create({
  baseURL: "http://localhost:8000",
  headers: {
    "X-Requested-With": "XMLHttpRequest",
    Accept: "application/json",
  },
});
import {
  User,
  Mail,
  Phone,
  MapPin,
  Upload,
  FileText,
  Send,
  ArrowLeft,
} from "lucide-react";

const JobApplication = () => {
  const { id } = useParams();
  const { isSignedIn } = useUser();

  // Log the ID for debugging
  useEffect(() => {
    console.log("Job ID from URL:", id);
  }, [id]);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    coverLetter: "",
  });

  const [cv, setCv] = useState(null);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const allowedTypes = [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      ];
      if (!allowedTypes.includes(file.type)) {
        setErrors((prev) => ({
          ...prev,
          cv: "Please upload a PDF or Word document",
        }));
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        setErrors((prev) => ({
          ...prev,
          cv: "File size must be less than 5MB",
        }));
        return;
      }
      setCv(file);
      setErrors((prev) => ({ ...prev, cv: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.firstName.trim())
      newErrors.firstName = "First name is required";
    if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\+?[\d\s\-\(\)]+$/.test(formData.phone)) {
      newErrors.phone = "Please enter a valid phone number";
    }
    if (!formData.address.trim()) newErrors.address = "Address is required";
    if (!cv) newErrors.cv = "Please upload your CV";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setErrors({}); // Clear previous errors

    try {
      const submitData = new FormData();
      submitData.append("firstName", formData.firstName);
      submitData.append("lastName", formData.lastName);
      submitData.append("email", formData.email);
      submitData.append("phone", formData.phone);
      submitData.append("address", formData.address);

      // Only append coverLetter if it's not empty
      if (formData.coverLetter) {
        submitData.append("coverLetter", formData.coverLetter);
      }

      // Append the file
      submitData.append("cv", cv);

      // Get CSRF token from cookies
      const csrfToken = Cookies.get("XSRF-TOKEN");

      // Make the request to the Laravel backend with CSRF token
      const response = await api.post(`/api/apply/${id}`, submitData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Accept: "application/json",
          "X-Requested-With": "XMLHttpRequest",
          "X-XSRF-TOKEN": csrfToken,
        },
        withCredentials: true,
      });

      // Handle successful submission
      setIsSubmitted(true);

      // Optionally reset the form
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        address: "",
        coverLetter: "",
      });
      setCv(null);
    } catch (error) {
      console.error("Error submitting application:", error);

      if (error.response) {
        // Handle validation errors (422 status code)
        if (error.response.status === 422 && error.response.data.errors) {
          // Transform Laravel validation errors to match our form's error state
          const validationErrors = {};
          Object.entries(error.response.data.errors).forEach(
            ([field, messages]) => {
              // Convert field names from snake_case to camelCase if needed
              const fieldName = field === "cv" ? "cv" : field;
              validationErrors[fieldName] = messages[0];
            }
          );
          setErrors(validationErrors);
          return;
        }

        // Handle other error responses
        let errorMessage =
          error.response.data?.message ||
          "Failed to submit application. Please try again.";
        setErrors({ submit: errorMessage });
      } else if (error.request) {
        // The request was made but no response was received
        setErrors({
          submit: "No response from server. Please check your connection.",
        });
      } else {
        // Something happened in setting up the request
        setErrors({
          submit: "Error setting up the request. Please try again.",
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const InputField = ({
    icon: Icon,
    label,
    name,
    type = "text",
    placeholder,
    required = true,
    rows,
  }) => (
    <div className="mb-6">
      <label className="flex items-center text-sm font-semibold text-gray-700 mb-2">
        <Icon className="w-4 h-4 mr-2 text-gray-500" />
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      {rows ? (
        <textarea
          name={name}
          value={formData[name]}
          onChange={handleInputChange}
          placeholder={placeholder}
          rows={rows}
          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
            errors[name] ? "border-red-500" : "border-gray-300"
          }`}
        />
      ) : (
        <input
          type={type}
          name={name}
          value={formData[name]}
          onChange={handleInputChange}
          placeholder={placeholder}
          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
            errors[name] ? "border-red-500" : "border-gray-300"
          }`}
        />
      )}
      {errors[name] && (
        <p className="text-red-500 text-sm mt-1">{errors[name]}</p>
      )}
    </div>
  );

  if (isSubmitted) {
    return (
      <div className="max-w-4xl mx-auto p-6 bg-gray-50 min-h-screen">
        <div className="bg-white rounded-xl shadow-lg p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg
              className="w-8 h-8 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Application Submitted!
          </h2>
          <p className="text-gray-600 mb-8">
            Thank you for applying! We've received your application and will
            review it shortly. You'll hear from us within 3-5 business days.
          </p>
          <div className="space-y-4">
            <button
              onClick={() => window.history.back()}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Back to Job Details
            </button>
            <p className="text-sm text-gray-500">
              Application ID: APP-{id}-{Date.now().toString().slice(-6)}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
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
      <div className="max-w-4xl mx-auto p-6 bg-gray-50 min-h-screen">
        <div className="mb-8">
          <button
            onClick={() => window.history.back()}
            className="flex items-center text-gray-600 hover:text-gray-800 mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Job Details
          </button>
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Apply for Position
            </h1>
            <p className="text-gray-600">Job ID: {id}</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <h2 className="text-xl font-bold text-gray-900 mb-6">
                  Personal Information
                </h2>
              </div>

              <InputField
                icon={User}
                label="First Name"
                name="firstName"
                placeholder="Enter your first name"
              />
              <InputField
                icon={User}
                label="Last Name"
                name="lastName"
                placeholder="Enter your last name"
              />
              <InputField
                icon={Mail}
                label="Email Address"
                name="email"
                type="email"
                placeholder="Enter your email address"
              />
              <InputField
                icon={Phone}
                label="Phone Number"
                name="phone"
                type="tel"
                placeholder="Enter your phone number"
              />

              <div className="md:col-span-2">
                <InputField
                  icon={MapPin}
                  label="Address"
                  name="address"
                  placeholder="Enter your full address"
                />
              </div>
            </div>

            <div className="mt-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Documents
              </h2>
              <div className="mb-6">
                <label className="flex items-center text-sm font-semibold text-gray-700 mb-2">
                  <Upload className="w-4 h-4 mr-2 text-gray-500" />
                  Upload CV/Resume
                  <span className="text-red-500 ml-1">*</span>
                </label>

                <div
                  className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
                    errors.cv
                      ? "border-red-300 bg-red-50"
                      : "border-gray-300 hover:border-gray-400"
                  }`}
                >
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    className="hidden"
                    id="cv-upload"
                  />
                  <label htmlFor="cv-upload" className="cursor-pointer">
                    {cv ? (
                      <div className="flex items-center justify-center">
                        <FileText className="w-8 h-8 text-green-600 mr-3" />
                        <div>
                          <p className="text-green-600 font-semibold">
                            {cv.name}
                          </p>
                          <p className="text-sm text-gray-500">
                            {(cv.size / (1024 * 1024)).toFixed(2)} MB
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div>
                        <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-600 font-semibold">
                          Click to upload your CV
                        </p>
                        <p className="text-sm text-gray-500 mt-2">
                          PDF, DOC, or DOCX (Max 5MB)
                        </p>
                      </div>
                    )}
                  </label>
                </div>
                {errors.cv && (
                  <p className="text-red-500 text-sm mt-1">{errors.cv}</p>
                )}
              </div>

              <InputField
                icon={FileText}
                label="Cover Letter (Optional)"
                name="coverLetter"
                placeholder="Write a short cover letter..."
                rows={5}
                required={false}
              />
            </div>

            {errors.submit && (
              <p className="text-red-500 text-sm mt-4">{errors.submit}</p>
            )}

            <div className="mt-8">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors ${
                  isSubmitting ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                <Send className="w-4 h-4" />
                {isSubmitting ? "Submitting..." : "Submit Application"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default JobApplication;
