import React, { useEffect, useState } from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import axios from "axios";
import {
  Button,
  CardActionArea,
  CardActions,
  Grid,
  Skeleton,
} from "@mui/material";

const fallbackBlogs = [
  {
    heading: "🌌 Journey Through the Stars",
    image: "https://source.unsplash.com/600x400/?space,galaxy",
    description: "Discover galaxies, black holes, and the endless mysteries of space.",
  },
  {
    heading: "🎬 Movies That Changed Cinema",
    image: "https://source.unsplash.com/600x400/?movies,cinema",
    description: "From classics to modern masterpieces — cinema that shaped history.",
  },
  {
    heading: "📜 Echoes of History",
    image: "https://source.unsplash.com/600x400/?history,ancient",
    description: "Uncover the fascinating events and figures that defined our world.",
  },
  {
    heading: "🐾 Wonders of Wildlife",
    image: "https://source.unsplash.com/600x400/?animals,wildlife",
    description: "A dive into the animal kingdom — from the smallest insects to mighty beasts.",
  },
];

const Cards = () => {
  const [blogs, setBlogs] = useState([]); 
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogDetails = async () => {
      try {
        const response = await axios.get("http://localhost:5000/auth/blogs");
        console.log("Blog Details:", response.data);
        setBlogs(response.data || []);
      } catch (error) {
        console.error("Error fetching blog details:", error);
        setBlogs([]); 
      } finally {
        setLoading(false);
      }
    };

    fetchBlogDetails();
  }, []);

  if (loading) {
    return (
      <div className="md:p-6 mt-20 m-2">
        <Grid
          container
          spacing={{ xs: 2, md: 3 }}
          columns={{ xs: 0, sm: 10, md: 14 }}
          display="flex"
          justifyContent="center"
        >
          {Array.from({ length: 4 }).map((_, index) => (
            <Grid item xs={12} sm={6} md={4} key={index} data-aos="zoom-out">
              <Card sx={{ maxWidth: 370 }}>
                <CardActionArea>
                  <Skeleton variant="rectangular" height={140} />
                  <CardContent>
                    <Skeleton variant="text" height={50} />
                    <Skeleton variant="text" height={20} />
                  </CardContent>
                </CardActionArea>
                <CardActions>
                  <Button size="small" color="primary">
                    <Skeleton variant="text" height={5} />
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </div>
    );
  }

  // ✅ If API returned nothing, show fallbackBlogs
  const displayBlogs = blogs.length === 0 ? fallbackBlogs : blogs;

  return (
    <div className="md:p-6 mt-20 m-2">
      <Grid
        container
        spacing={{ xs: 2, md: 3 }}
        columns={{ xs: 0, sm: 10, md: 14 }}
        display="flex"
        justifyContent="center"
      >
        {displayBlogs.map((blog, index) => (
          <Grid item xs={2} sm={4} md={4} key={index} data-aos="zoom-out">
            <Card sx={{ maxWidth: 370 }}>
              <CardActionArea>
                <CardMedia
                  component="img"
                  className="h-60"
                  image={blog.image || blog.sections?.[0]?.images?.[0]}
                  alt="Blog Image"
                />
                <CardContent>
                  <Typography gutterBottom variant="h5" component="div">
                    {blog.heading || "Untitled Blog"}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {blog.description ||
                      (blog.sections?.[0]?.paragraphs?.[0]
                        ? blog.sections[0].paragraphs[0].slice(0, 100) + "..."
                        : "No description available.")}
                  </Typography>
                </CardContent>
              </CardActionArea>
              <CardActions>
                <Button size="small" color="primary">
                  Learn More
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
};

export default Cards;
