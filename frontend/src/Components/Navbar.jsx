import { useState } from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import Container from "@mui/material/Container";
import Button from "@mui/material/Button";
import MenuItem from "@mui/material/MenuItem";
import { Link } from "react-router-dom";
import { SignInButton, SignUpButton, UserButton, useUser } from "@clerk/clerk-react";

const pages = ["Home", "Jobs", "Contact Us", "About Us"];
const routes = {
  Home: "/",
  Jobs: "/jobs",
  "Contact Us": "/contact",
  "About Us": "/about",
};

function Navbar() {
  const [anchorElNav, setAnchorElNav] = useState(null);

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const AuthButtons = () => {
    const { isSignedIn } = useUser();
  
  return (
    <AppBar
      position="static"
      sx={{
        backgroundColor: "white",
        color: "black",
        boxShadow: "none",
        zIndex: 2,
        height: "80px",
      }}
    >
      <Container maxWidth="xl" >
        <Toolbar disableGutters sx={{ height: "80px", px: { xs: 1, md: 3 } }}>
          {/* Logo */}
          <Box
            component="img"
            src="logo-removebg-preview.png"
            alt="Logo"
            sx={{ width: 150, height: "auto", objectFit: "contain", mr: 2 }}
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
                <MenuItem key={page} onClick={handleCloseNavMenu} component={Link} to={routes[page]}>
                  <Typography textAlign="center">{page}</Typography>
                </MenuItem>
              ))}
            </Menu>
          </Box>

          {/* Desktop Menu Items */}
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
              <Button
                key={page}
                component={Link}
                to={routes[page]}
                sx={{
                  color: "black ",
                  fontWeight: 700,
                  fontSize: "1rem",
                  textTransform: "none",
                }}
              >
                {page}
              </Button>
            ))}
          </Box>

          {/* Login and Sign Up Buttons */}
          <Box sx={{ flexGrow: 0, display: "flex", gap: 2, alignItems: "center" }}>
      {isSignedIn ? (
        <UserButton afterSignOutUrl="/" />
      ) : (
        <>
          <SignInButton>
            <Button variant="outlined" color="inherit" sx={{ textTransform: "none" }}>
              Login
            </Button>
          </SignInButton>

          <SignUpButton>
            <Button variant="contained" color="primary" sx={{ textTransform: "none" }}>
              Sign Up
            </Button>
          </SignUpButton>
        </>
      )}
    </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default Navbar;
