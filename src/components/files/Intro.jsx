import React from "react";
import { Box, Typography, Container, useTheme } from "@mui/material";

const Intro = () => {
  const theme = useTheme();

  return (
    <Box
      component="section"
      role="contentinfo"
      sx={{
        py: { xs: 8, md: 12 },
        textAlign: "center",
        background: theme.palette.mode === "dark" ? "#121212" : "#fafafa",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative gradient accent blur (modern aesthetic) */}
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          top: "-80px",
          left: "-80px",
          width: "220px",
          height: "220px",
          borderRadius: "50%",
          background:
            "linear-gradient(135deg, rgba(25,118,210,0.25), rgba(156,39,176,0.25))",
          filter: "blur(60px)",
          zIndex: 0,
        }}
      />
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          bottom: "-90px",
          right: "-90px",
          width: "240px",
          height: "240px",
          borderRadius: "50%",
          background:
            "linear-gradient(135deg, rgba(244,67,54,0.25), rgba(25,118,210,0.2))",
          filter: "blur(70px)",
          zIndex: 0,
        }}
      />

      <Container maxWidth="md" sx={{ position: "relative", zIndex: 1 }}>
        {/* Heading */}
        <Typography
          variant="h4"
          component="h2"
          data-aos="fade-up"
          sx={{
            fontWeight: 700,
            fontSize: { xs: "2rem", md: "2.6rem" },
            lineHeight: 1.4,
            mb: 3,
            letterSpacing: "-0.01em",
          }}
        >
          Explore a world of{" "}
          <Box
            component="span"
            sx={{
              color: "#1976d2",
              fontWeight: 800,
              background: "linear-gradient(90deg,#42a5f5,#1976d2)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            facts
          </Box>
          ,{" "}
          <Box
            component="span"
            sx={{
              color: "#9c27b0",
              fontWeight: 800,
              background: "linear-gradient(90deg,#ba68c8,#9c27b0)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            stories
          </Box>{" "}
          &{" "}
          <Box
            component="span"
            sx={{
              color: "#f44336",
              fontWeight: 800,
              background: "linear-gradient(90deg,#ef5350,#f44336)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            events
          </Box>{" "}
          that spark curiosity ✨
        </Typography>

        {/* Subheading */}
        <Typography
          variant="h6"
          data-aos="fade-up"
          data-aos-delay="150"
          sx={{
            fontWeight: 400,
            fontSize: { xs: "1rem", md: "1.2rem" },
            color: theme.palette.text.secondary,
            maxWidth: "640px",
            mx: "auto",
            lineHeight: 1.6,
          }}
        >
          Dive into a{" "}
          <Box component="span" sx={{ fontWeight: 600, color: "#42a5f5" }}>
            treasure trove
          </Box>{" "}
          of knowledge, creativity, and discovery — designed to inspire today’s{" "}
          <Box component="span" sx={{ fontWeight: 600, color: "#f48fb1" }}>
            curious minds
          </Box>
          .
        </Typography>
      </Container>
    </Box>
  );
};

export default Intro;
