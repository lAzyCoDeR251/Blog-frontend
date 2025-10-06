import React from "react";
import { Box, Typography, Container, IconButton, useTheme } from "@mui/material";
import { ArrowForward } from "@mui/icons-material";

const AboutUsShort = () => {
  const theme = useTheme();

  return (
    <Box
      component="section"
      sx={{
        background: theme.palette.mode === "dark" ? "#000" : "#111",
        color: "#fff",
        py: { xs: 8, md: 12 },
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background gradient blobs for modern vibe */}
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          top: "-100px",
          left: "-100px",
          width: "250px",
          height: "250px",
          borderRadius: "50%",
          background:
            "linear-gradient(135deg, rgba(25,118,210,0.25), rgba(156,39,176,0.25))",
          filter: "blur(90px)",
          zIndex: 0,
        }}
      />
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          bottom: "-120px",
          right: "-120px",
          width: "280px",
          height: "280px",
          borderRadius: "50%",
          background:
            "linear-gradient(135deg, rgba(244,67,54,0.25), rgba(25,118,210,0.2))",
          filter: "blur(100px)",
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
            fontWeight: 300,
            fontSize: { xs: "1.8rem", md: "2.4rem" },
            mb: 3,
            letterSpacing: "-0.01em",
          }}
        >
          Welcome to{" "}
          <Box
            component="span"
            sx={{
              fontWeight: 700,
              background: "linear-gradient(90deg,#42a5f5,#f48fb1,#ffb74d)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Mclectic
          </Box>{" "}
          – Your Gateway to Eclectic Knowledge!
        </Typography>

        {/* Body Text */}
        <Typography
          variant="body1"
          data-aos="fade-up"
          data-aos-delay="150"
          sx={{
            fontWeight: 300,
            fontSize: { xs: "1rem", md: "1.15rem" },
            lineHeight: 1.7,
            textAlign: "justify",
            color: theme.palette.grey[300],
            mb: 4,
          }}
        >
          Mclectic is a platform that offers a wide range of content on{" "}
          <Box component="span" sx={{ fontWeight: 500, color: "#90caf9" }}>
            movies
          </Box>
          ,{" "}
          <Box component="span" sx={{ fontWeight: 500, color: "#ce93d8" }}>
            space
          </Box>
          ,{" "}
          <Box component="span" sx={{ fontWeight: 500, color: "#ffb74d" }}>
            history
          </Box>
          , animals, and more. It’s not just a blog, but a{" "}
          <Box component="span" sx={{ fontStyle: "italic", color: "#f48fb1" }}>
            celebration of curiosity
          </Box>{" "}
          and the richness of our world. Explore captivating stories and
          mind-expanding facts that inspire, educate, and entertain.
        </Typography>

        {/* Closing Line */}
        <Typography
          variant="h6"
          data-aos="fade-up"
          data-aos-delay="300"
          sx={{
            fontWeight: 300,
            fontSize: { xs: "1.1rem", md: "1.25rem" },
            mb: 3,
            color: theme.palette.grey[200],
          }}
        >
          Join us on an adventure of{" "}
          <Box component="span" sx={{ fontWeight: 600, color: "#42a5f5" }}>
            endless discovery
          </Box>{" "}
          with Mclectic.
        </Typography>

        {/* Call-to-action Icon */}
        <IconButton
          size="large"
          data-aos="zoom-in"
          sx={{
            mt: 2,
            border: "2px solid #42a5f5",
            color: "#42a5f5",
            transition: "all 0.3s ease",
            "&:hover": {
              background: "linear-gradient(90deg,#42a5f5,#1976d2)",
              color: "#fff",
              transform: "translateX(4px)",
            },
          }}
        >
          <ArrowForward />
        </IconButton>
      </Container>
    </Box>
  );
};

export default AboutUsShort;
