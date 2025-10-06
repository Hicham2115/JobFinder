import { useState } from "react";
import { Link } from "react-router-dom";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import Container from "@mui/material/Container";
import Button from "@mui/material/Button";
import MenuItem from "@mui/material/MenuItem";
import {
  SignInButton,
  SignUpButton,
  UserButton,
  useUser,
} from "@clerk/clerk-react";

const pages = ["Home", "Jobs", "Contact Us", "About Us"];
const routes = {
  Home: "/",
  Jobs: "/jobs",
  "Contact Us": "/contact",
  "About Us": "/about",
};

function Hero() {
  const [anchorElNav, setAnchorElNav] = useState(null);

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const { isSignedIn } = useUser();

  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        height: "100vh",
        backgroundImage:
          'url("https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1920&auto=format&fit=crop&q=100")',
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Soft Black Overlay */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0, 0, 0, 0.13)",
          zIndex: 1,
          pointerEvents: "none",
        }}
      />

      {/* Navbar */}
      <AppBar
        position="static"
        sx={{
          backgroundColor: "rgba(0, 0, 0, 0.16)",
          boxShadow: "none",
          zIndex: 2,
          height: "80px",
        }}
      >
        <Container maxWidth="xl">
          <Toolbar disableGutters sx={{ height: "80px", px: { xs: 1, md: 3 } }}>
            {/* Logo */}
            <Box
              component="img"
              src="logo-removebg-preview.png"
              alt="Logo"
              sx={{
                width: 150,
                height: "auto",
                objectFit: "contain",
                mr: 2,
              }}
            />

            {/* Mobile Menu Icon */}
            <Box sx={{ flexGrow: 1, display: { xs: "flex", md: "none" } }}>
              <IconButton
                size="large"
                aria-label="menu"
                onClick={handleOpenNavMenu}
                color="inherit"
              >
                <i className="bx bx-menu" style={{ fontSize: 28 }}></i>
              </IconButton>
              <Menu
                anchorEl={anchorElNav}
                open={Boolean(anchorElNav)}
                onClose={handleCloseNavMenu}
                anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
                transformOrigin={{ vertical: "top", horizontal: "left" }}
                sx={{ display: { xs: "block", md: "none" } }}
              >
                {pages.map((page) => (
                  <MenuItem key={page} onClick={handleCloseNavMenu}>
                    <Link
                      to={routes[page]}
                      style={{
                        textDecoration: "none",
                        color: "inherit",
                        width: "100%",
                        textAlign: "center",
                      }}
                    >
                      <Typography textAlign="center">{page}</Typography>
                    </Link>
                  </MenuItem>
                ))}
              </Menu>
            </Box>

            {/* Desktop Menu */}
            <Box
              sx={{
                flexGrow: 1,
                display: { xs: "none", md: "flex" },
                justifyContent: "center",
                gap: 3,
                alignItems: "center",
              }}
            >
              {pages.map((page) => (
                <Link
                  key={page}
                  to={routes[page]}
                  style={{ textDecoration: "none" }}
                >
                  <Button
                    onClick={handleCloseNavMenu}
                    sx={{
                      color: "white",
                      fontWeight: 700,
                      fontSize: "1rem",
                      textTransform: "none",
                    }}
                  >
                    {page}
                  </Button>
                </Link>
              ))}
            </Box>

            {/* Login / Sign Up */}
            <Box
              sx={{
                flexGrow: 0,
                display: "flex",
                gap: 2,
                alignItems: "center",
              }}
            >
              <Button
                variant="contained"
                color="primary"
                sx={{ fontSize: "0.7rem", fontWeight: 700 }}
                component={Link}
                to="/adminLoginDashboard"
              >
                Admin Dashboard
              </Button>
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
          </Toolbar>
        </Container>
      </AppBar>

      {/* Hero Content */}
      <Box
        sx={{
          zIndex: 2,
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          px: 2,
          textAlign: "center",
          color: "white",
        }}
      >
        <Typography
          variant="h3"
          sx={{
            fontWeight: "bold",
            fontSize: { xs: "2rem", sm: "3rem", md: "4rem" },
            mb: 2,
          }}
        >
          Find & Hire Experts for any Job
        </Typography>

        <Typography
          variant="h6"
          sx={{
            fontWeight: 500,
            fontSize: { xs: "1rem", sm: "1.25rem", md: "1.5rem" },
            maxWidth: 700,
            mb: 4,
          }}
        >
          Find Jobs, Employment & Career Opportunities. Some of the companies
          we've helped recruit excellent applicants over the years.
        </Typography>
        <Button
          variant="contained"
          sx={{
            fontSize: "1rem",
            width: { xs: "60%", sm: "40%", md: "20%" },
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
          <Link to="/jobs">Start Applying Now !</Link>
        </Button>
      </Box>
    </Box>
  );
}

export default Hero;
