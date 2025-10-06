import { Button } from "@mui/material";
import { FileText, Package, Users, Phone, Cpu, Zap, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import Box from "@mui/material/Box";
import { SignInButton, SignUpButton, UserButton, useUser } from "@clerk/clerk-react";

const FeatureCard = ({ icon: Icon, title, description, readMore = true }) => (
  <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200">
    <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mb-4">
      <Icon className="w-6 h-6 text-blue-500" />
    </div>
    <h3 className="text-xl font-semibold text-gray-900 mb-3">{title}</h3>
    <p className="text-gray-500 text-sm leading-relaxed mb-4">{description}</p>
  </div>
);

function AboutUs() {
  const topRowFeatures = [
    {
      icon: FileText,
      title: "Apply with confidence",
      description: "Many desktop publishing now use and a search for job.",
    },
    {
      icon: Package,
      title: "Reduce Hiring Bias",
      description: "Many desktop publishing now use and a search for job.",
    },
    {
      icon: Users,
      title: "Proactive Employers",
      description: "Many desktop publishing now use and a search for job.",
    },
    {
      icon: Users,
      title: "Proactive Employers",
      description: "Many desktop publishing now use and a search for job.",
    },
  ];

  const bottomRowFeatures = [
    {
      icon: Phone,
      title: "24/7 Support",
      description: "Many desktop publishing now use and a search for job.",
    },
    {
      icon: Cpu,
      title: "Tech & Startup Jobs",
      description: "Many desktop publishing now use and a search for job.",
    },
    {
      icon: Zap,
      title: "Quick & Easy",
      description: "Many desktop publishing now use and a search for job.",
    },
    {
      icon: Clock,
      title: "Save Time",
      description: "Many desktop publishing now use and a search for job.",
    },
  ];

  const { isSignedIn } = useUser();

  return (
    <div>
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
      </header>
      <h1 className="text-4xl font-bold text-gray-900 mb-4 flex justify-center mt-10 ">
        ABOUT US
      </h1>

      <div className="flex flex-col lg:flex-row items-center justify-center gap-10 px-4 lg:px-20 mt-10">
        <div className="relative flex-shrink-0">
          <img
            src="https://jobnova-shreethemes.vercel.app/static/media/ab01.016884c7bf778010e79c.jpg"
            className="rounded-lg w-[300px] sm:w-[400px] mx-auto lg:mx-0"
            alt=""
          />
        </div>
        <div className="max-w-xl">
          <h1 className="text-3xl sm:text-4xl font-bold mb-6">
            Millions of jobs. Find the one that's right for you.
          </h1>
          <p className="text-lg text-gray-600 mb-6">
            Search all the open positions on the web. Get your own personalized
            salary estimate. Read reviews on over 30000+ companies worldwide.
          </p>
          <ul>
            {[
              "Digital Marketing Solutions for Tomorrow",
              "Our Talented & Experienced Marketing Agency",
              "Create your own skin to match your brand",
            ].map((text, index) => (
              <li key={index} className="text-[20px] pb-2 flex items-start">
                <i
                  className="bx bx-badge-check mr-2"
                  style={{ color: "blue", fontSize: "20px" }}
                ></i>
                {text}
              </li>
            ))}
          </ul>
          <Button
            variant="contained"
            sx={{
              fontSize: "1rem",
              mt: 4,
              width: { xs: "100%", sm: "60%", md: "50%" },
              bgcolor: "primary.main",
              color: "white",
              fontWeight: "bold",
              borderRadius: 2,
              py: 1.5,
              boxShadow: "0 4px 10px rgba(0, 0, 0, 0.2)",
              transition: "background-color 0.3s ease",
              "&:hover": {
                bgcolor: "primary.dark",
                boxShadow: "0 6px 12px rgba(0, 0, 0, 0.3)",
              },
            }}
          >
            <Link to="/about">About us !</Link>
          </Button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6 space-y-8 mt-20">
        {/* Top Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {topRowFeatures.map((feature, index) => (
            <FeatureCard
              key={`top-${index}`}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {bottomRowFeatures.map((feature, index) => (
            <FeatureCard
              key={`bottom-${index}`}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>

      <h1 className="text-4xl font-bold text-gray-900 mb-4 flex justify-center mt-10">
        Have Question ? Get in touch!
      </h1>
      <p className="text-lg text-gray-600 w-150 ml-auto mr-auto text-center">
        Start working with Jobna that can provide everything you need to
        generate awareness, drive traffic, connect.
      </p>

      <Link to="/contact">
        <Button
          variant="contained"
          sx={{
            fontSize: "0.875rem", // smaller text
            ml: { xs: "0", sm: "50px", md: "100px" }, // less margin
            width: { xs: "50%", sm: "30%", md: "15%" }, // narrower width
            bgcolor: "primary.main",
            color: "white",
            fontWeight: "bold",
            display: "flex",
            ml: "530px",
            mt: "30px",
            mb: "30px",
            borderRadius: 2,
            py: 1, // less vertical padding
            boxShadow: "0 3px 8px rgba(0, 0, 0, 0.15)",
            transition: "background-color 0.3s ease",
            "&:hover": {
              bgcolor: "primary.dark",
              boxShadow: "0 5px 10px rgba(0, 0, 0, 0.2)",
            },
          }}
        >
          Contact Us!
        </Button>
      </Link>
    </div>
  );
}

export default AboutUs;
