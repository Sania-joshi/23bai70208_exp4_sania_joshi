import { Link } from "react-router-dom";
import { useContext } from "react";
import { AppBar, Toolbar, Box, Button } from "@mui/material";
import { AppContext } from "../context/AppContext";
import ThemeToggle from "./ThemeToggle";
import "./Navbar.css";

const Navbar = () => {
  const { state } = useContext(AppContext);

  return (
    <AppBar position="static" className="navbar-appbar" elevation={0}>
      <Toolbar className="navbar-toolbar">
        <Box component={Link} to="/" className="logo-box">
          <span className="logo-icon">✨</span>
          <span className="logo-text">Experiment-4</span>
        </Box>

        <Box className="nav-menu">
          <Box className="nav-links">
            <Button
              component={Link}
              to="/"
              className="nav-link"
              startIcon={<span>🏠</span>}
            >
              Home
            </Button>
            <Button
              component={Link}
              to="/projects"
              className="nav-link"
              startIcon={<span>📂</span>}
            >
              Projects
            </Button>
            <Button
              component={Link}
              to="/analytics"
              className="nav-link"
              startIcon={<span>📊</span>}
            >
              Analytics
            </Button>
            <Button
              component={Link}
              to="/dashboard"
              className="nav-link"
              startIcon={<span>📈</span>}
            >
              Dashboard
            </Button>
          </Box>

          <Box className="nav-actions">
            <span
              className="theme-indicator"
              title={`Current: ${state.theme} mode`}
            >
              {state.theme === "light" ? "☀️" : "🌙"}
            </span>
            <ThemeToggle />
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;