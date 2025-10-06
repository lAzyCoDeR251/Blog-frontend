import React, { useState, useEffect } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Button,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Divider,
  Menu,
  MenuItem,
  Paper,
  Box,
  useTheme,
} from "@mui/material";
import {
  Menu as MenuIcon,
  Close as CloseIcon,
  ArrowDropDown as ArrowDropDownIcon,
  PersonAdd,
  Settings,
} from "@mui/icons-material";
import { Link as RouterLink, useLocation } from "react-router-dom";
import logoImage from "../Assests/Mclectic.png";

const navItems = [
  { label: "Movies", path: "/movies" },
  { label: "Facts", path: "/facts" },
  { label: "Space", path: "/space" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

function Header() {
  const theme = useTheme();
  const location = useLocation();
  const [time, setTime] = useState(new Date());
  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);

  const openMenu = Boolean(anchorEl);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedTime = time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const formattedDate = time.toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" });

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);
  const handleMenuClick = (e) => setAnchorEl(e.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backdropFilter: "blur(10px)",
        background: theme.palette.mode === "dark"
          ? "rgba(18,18,18,0.8)"
          : "rgba(255,255,255,0.8)",
        borderBottom: `1px solid ${theme.palette.divider}`,
        color: "text.primary",
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between" }}>
        {/* Logo */}
        <RouterLink to="/" style={{ textDecoration: "none", display: "flex", alignItems: "center" }}>
          <img
            src={logoImage}
            alt="Mclectic Logo"
            style={{ maxHeight: "38px", transition: "transform 0.3s ease" }}
            onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
          />
        </RouterLink>

        {/* Desktop Navigation */}
        <Box sx={{ display: { xs: "none", md: "flex" }, alignItems: "center", gap: "1.5rem" }}>
          {navItems.map(({ label, path }) => (
            <Button
              key={label}
              component={RouterLink}
              to={path}
              sx={{
                fontWeight: location.pathname === path ? 700 : 500,
                fontSize: "0.95rem",
                position: "relative",
                color: "text.primary",
                textTransform: "none",
                "&:after": {
                  content: '""',
                  position: "absolute",
                  width: location.pathname === path ? "100%" : "0%",
                  height: "2px",
                  left: 0,
                  bottom: -4,
                  background: "linear-gradient(90deg, #1976d2, #42a5f5)",
                  transition: "width 0.3s ease",
                },
                "&:hover:after": {
                  width: "100%",
                },
              }}
            >
              {label}
            </Button>
          ))}

          {/* More Menu */}
          <Button
            onClick={handleMenuClick}
            endIcon={<ArrowDropDownIcon />}
            sx={{
              textTransform: "none",
              fontWeight: 500,
              fontSize: "0.95rem",
              "&:hover": { background: "transparent" },
            }}
          >
            More
          </Button>
          <Menu
            anchorEl={anchorEl}
            open={openMenu}
            onClose={handleMenuClose}
            PaperProps={{
              sx: {
                mt: 1,
                borderRadius: 2,
                boxShadow: 4,
              },
            }}
          >
            <MenuItem onClick={handleMenuClose}>Profile</MenuItem>
            <MenuItem onClick={handleMenuClose}>My account</MenuItem>
            <Divider />
            <MenuItem onClick={handleMenuClose}>
              <PersonAdd fontSize="small" sx={{ mr: 1 }} /> Add another account
            </MenuItem>
            <MenuItem onClick={handleMenuClose}>
              <Settings fontSize="small" sx={{ mr: 1 }} /> Settings
            </MenuItem>
            <MenuItem onClick={handleMenuClose}>Logout</MenuItem>
          </Menu>

          {/* Time + Date */}
          <Typography variant="body2" sx={{ ml: 3, fontWeight: 600, opacity: 0.8 }}>
            {formattedTime} · {formattedDate}
          </Typography>
        </Box>

        {/* Mobile Menu Icon */}
        <Box sx={{ display: { xs: "flex", md: "none" } }}>
          <IconButton edge="end" onClick={handleDrawerToggle}>
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </IconButton>
        </Box>
      </Toolbar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        PaperProps={{
          sx: { width: 260, borderTopLeftRadius: 16, borderBottomLeftRadius: 16 },
        }}
      >
        <Box sx={{ p: 2 }}>
          <List>
            {navItems.map(({ label, path }) => (
              <ListItem
                key={label}
                button
                component={RouterLink}
                to={path}
                selected={location.pathname === path}
                onClick={handleDrawerToggle}
                sx={{
                  borderRadius: 1,
                  "&.Mui-selected": {
                    background: "linear-gradient(90deg,#1976d2,#42a5f5)",
                    color: "#fff",
                  },
                }}
              >
                <ListItemText
                  primary={label}
                  primaryTypographyProps={{
                    fontWeight: location.pathname === path ? 700 : 500,
                  }}
                />
              </ListItem>
            ))}
            <Divider sx={{ my: 1 }} />
            <ListItem button onClick={handleMenuClick}>
              <ListItemText primary="More" />
              <ArrowDropDownIcon />
            </ListItem>
          </List>

          {/* Time + Date (Mobile) */}
          <Paper
            elevation={0}
            sx={{
              mt: 3,
              textAlign: "center",
              p: 2,
              borderRadius: 2,
              background: theme.palette.mode === "dark" ? "#1e1e1e" : "#f5f5f5",
            }}
          >
            <Typography variant="body2" fontWeight={600}>
              {formattedTime}
            </Typography>
            <Typography variant="caption" sx={{ opacity: 0.7 }}>
              {formattedDate}
            </Typography>
          </Paper>
        </Box>
      </Drawer>
    </AppBar>
  );
}

export default Header;
