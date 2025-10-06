import React from "react";
import { Box, Typography, Container, Button, useTheme } from "@mui/material";
import image from "../Assests/banner1.png";

const Welcome = () => {
  const theme = useTheme();

  return (
    <Box
      component="section"
      role="banner"
      sx={{
        position: "relative",
        width: "100%",
        height: { xs: "75vh", md: "100vh" },
        backgroundImage: `url(${image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#fff",
        textAlign: "center",
        overflow: "hidden",
      }}
    >
      {/* Gradient Overlay with modern vibe */}
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(135deg, rgba(0,0,0,0.75), rgba(25,118,210,0.5))",
          zIndex: 1,
        }}
      />

      {/* Content */}
      <Container
        sx={{
          position: "relative",
          zIndex: 2,
          px: { xs: 2, md: 6 },
        }}
      >
        {/* Animated Heading */}
        <Typography
          variant="h2"
          component="h1"
          data-aos="zoom-in"
          sx={{
            fontWeight: 800,
            fontSize: { xs: "2.2rem", sm: "2.8rem", md: "3.6rem" },
            lineHeight: 1.25,
            mb: 2,
            letterSpacing: "-0.02em",
            background: "linear-gradient(90deg,#90CAF9,#f48fb1,#ffb74d)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Welcome to <span role="img" aria-label="sparkle">✨</span> Mclectic
        </Typography>

        {/* Subheading */}
        <Typography
          variant="h6"
          data-aos="fade-up"
          sx={{
            fontWeight: 400,
            fontSize: { xs: "1rem", sm: "1.15rem", md: "1.25rem" },
            maxWidth: "680px",
            mx: "auto",
            mb: 4,
            color: theme.palette.grey[200],
          }}
        >
          Discover{" "}
          <Box component="span" sx={{ color: "#ffb74d", fontWeight: 600 }}>
            movies 🎬
          </Box>
          ,{" "}
          <Box component="span" sx={{ color: "#ce93d8", fontWeight: 600 }}>
            space 🚀
          </Box>
          ,{" "}
          <Box component="span" sx={{ color: "#f48fb1", fontWeight: 600 }}>
            history 📜
          </Box>{" "}
          & more — all in one place.
        </Typography>

        {/* Call-to-Action Button */}
        <Button
          variant="contained"
          size="large"
          data-aos="fade-up"
          sx={{
            borderRadius: "999px",
            px: { xs: 3.5, md: 5 },
            py: 1.4,
            fontSize: "1rem",
            fontWeight: 600,
            textTransform: "none",
            background: "linear-gradient(135deg, #1976d2, #42a5f5)",
            boxShadow: "0 6px 20px rgba(25,118,210,0.35)",
            transition: "all 0.35s ease",
            "&:hover": {
              transform: "translateY(-3px) scale(1.03)",
              boxShadow: "0 10px 28px rgba(25,118,210,0.45)",
              background: "linear-gradient(135deg, #1565c0, #1e88e5)",
            },
          }}
        >
          Start Exploring 🚀
        </Button>
      </Container>
    </Box>
  );
};

export default Welcome;
