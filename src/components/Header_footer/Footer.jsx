import React from "react";
import {
  Box,
  Grid,
  Typography,
  Link,
  Divider,
  IconButton,
  Container,
  useTheme,
} from "@mui/material";
import {
  Facebook,
  Twitter,
  Instagram,
  YouTube,
} from "@mui/icons-material";
import { Link as RouterLink } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import logoImage from "../Assests/Mclectic.png";

const Footer = () => {
  const theme = useTheme();

  return (
    <Box
      component="footer"
      sx={{
        mt: 8,
        background: theme.palette.mode === "dark" ? "#111" : "#fafafa",
        color: "text.primary",
        borderTop: `1px solid ${theme.palette.divider}`,
        pt: 6,
        pb: 3,
      }}
    >
      <Container maxWidth="lg">
        {/* Top Row: Logo + Links */}
        <Grid container spacing={4} justifyContent="center">
          {/* Logo */}
          <Grid item xs={12} md={4} textAlign="center">
            <RouterLink to="/" style={{ textDecoration: "none" }}>
              <Box
                component="img"
                src={logoImage}
                alt="Mclectic Logo"
                sx={{
                  maxHeight: 60,
                  mb: 1,
                  transition: "transform 0.3s ease",
                  "&:hover": { transform: "scale(1.05)" },
                }}
              />
            </RouterLink>
            <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
              Eclectic Knowledge 🌍
            </Typography>
          </Grid>

          {/* Explore */}
          <Grid item xs={6} md={2}>
            <Typography
              variant="h6"
              sx={{
                fontSize: "1rem",
                fontWeight: 700,
                mb: 2,
                borderBottom: "2px solid",
                borderColor: "primary.main",
                display: "inline-block",
              }}
            >
              Explore
            </Typography>
            <Box display="flex" flexDirection="column" gap={1}>
              <Link component={RouterLink} to="/space" underline="hover">
                Space
              </Link>
              <Link component={RouterLink} to="/facts" underline="hover">
                Facts
              </Link>
              <Link component={RouterLink} to="/movies" underline="hover">
                Movies
              </Link>
            </Box>
          </Grid>

          {/* Links */}
          <Grid item xs={6} md={2}>
            <Typography
              variant="h6"
              sx={{
                fontSize: "1rem",
                fontWeight: 700,
                mb: 2,
                borderBottom: "2px solid",
                borderColor: "secondary.main",
                display: "inline-block",
              }}
            >
              Links
            </Typography>
            <Box display="flex" flexDirection="column" gap={1}>
              <Link component={RouterLink} to="/about" underline="hover">
                About
              </Link>
              <Link component={RouterLink} to="/contact" underline="hover">
                Contact
              </Link>
              <Link component={RouterLink} to="/connect" underline="hover">
                Connect
              </Link>
            </Box>
          </Grid>

          {/* More */}
          <Grid item xs={12} md={2}>
            <Typography
              variant="h6"
              sx={{
                fontSize: "1rem",
                fontWeight: 700,
                mb: 2,
                borderBottom: "2px solid",
                borderColor: "error.main",
                display: "inline-block",
              }}
            >
              More
            </Typography>
            <Box display="flex" flexDirection="column" gap={1}>
              <Link component={RouterLink} to="/work" underline="hover">
                Work With Me
              </Link>
              <HashLink smooth to="/contact#faq" style={{ textDecoration: "none", color: "inherit" }}>
                FAQs
              </HashLink>
              <Link href="https://youtube.com" target="_blank" underline="hover">
                YouTube
              </Link>
            </Box>
          </Grid>
        </Grid>

        {/* Quote */}
        <Box textAlign="center" my={4}>
          <Typography
            variant="body1"
            sx={{
              fontStyle: "italic",
              maxWidth: "700px",
              mx: "auto",
              fontWeight: 300,
            }}
          >
            "Exploring the vast tapestry of knowledge, our channel embraces the
            eclectic — offering insights into every realm. Discover the joy of
            learning without boundaries."
          </Typography>
        </Box>

        <Divider sx={{ my: 3 }} />

        {/* Bottom Row: Socials + Copyright */}
        <Grid
          container
          justifyContent="space-between"
          alignItems="center"
          sx={{ textAlign: { xs: "center", md: "left" } }}
        >
          <Grid item xs={12} md="auto" mb={{ xs: 2, md: 0 }}>
            <Typography variant="body2" color="text.secondary">
              &copy; {new Date().getFullYear()} Mclectic. All Rights Reserved.
            </Typography>
          </Grid>

          {/* Social Icons */}
          <Grid item>
            <Box display="flex" justifyContent="center" gap={2}>
              <IconButton
                component="a"
                href="https://facebook.com"
                target="_blank"
                aria-label="Facebook"
                sx={{ color: "text.secondary", "&:hover": { color: "#1877f2" } }}
              >
                <Facebook />
              </IconButton>
              <IconButton
                component="a"
                href="https://twitter.com"
                target="_blank"
                aria-label="Twitter"
                sx={{ color: "text.secondary", "&:hover": { color: "#1DA1F2" } }}
              >
                <Twitter />
              </IconButton>
              <IconButton
                component="a"
                href="https://instagram.com"
                target="_blank"
                aria-label="Instagram"
                sx={{ color: "text.secondary", "&:hover": { color: "#E1306C" } }}
              >
                <Instagram />
              </IconButton>
              <IconButton
                component="a"
                href="https://youtube.com"
                target="_blank"
                aria-label="YouTube"
                sx={{ color: "text.secondary", "&:hover": { color: "#FF0000" } }}
              >
                <YouTube />
              </IconButton>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Footer;
