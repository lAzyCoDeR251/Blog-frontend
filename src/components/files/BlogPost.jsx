import React, { useEffect, useState } from "react";
import axios from "axios";
import { Divider, Skeleton } from "@mui/material";
import "../../App.css";

const tempBlogs = [
  {
    heading: "🌌 Journey Through the Stars",
    sections: [
      {
        paragraphs: [
          "Space has always fascinated humanity. From ancient stargazers to modern telescopes, our curiosity about the cosmos has driven exploration.",
          "In this blog, we uncover the mysteries of galaxies far beyond our reach."
        ],
        images: "https://source.unsplash.com/800x400/?galaxy,space",
        afterImageParagraphs: [
          "Black holes, nebulae, and exoplanets — each discovery challenges our imagination."
        ],
      },
    ],
    videos: "https://www.youtube.com/embed/31z7mZ2i4nU", // optional
  },
  {
    heading: "🎬 Movies That Changed Cinema",
    sections: [
      {
        paragraphs: [
          "Movies are more than entertainment — they shape culture, spark conversations, and sometimes even inspire revolutions.",
          "From the golden age of Hollywood to the rise of streaming platforms, cinema continues to evolve."
        ],
        images: "https://source.unsplash.com/800x400/?cinema,movie",
        afterImageParagraphs: [
          "We’ll explore timeless classics, modern masterpieces, and underrated gems."
        ],
      },
    ],
  },
];

const BlogPost = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogDetails = async () => {
      try {
        const response = await axios.get("http://localhost:5000/blogs/recent-blogs");

        // Use fetched blogs or fallback
        const fetchedBlogs = response.data && response.data.length > 0 ? response.data : [];

        // Ensure at least 2 blogs are available
        const combinedBlogs = [...fetchedBlogs, ...tempBlogs].slice(0, 2);

        setBlogs(combinedBlogs);
      } catch (error) {
        console.error("Error fetching blog details:", error);

        // Fallback only (2 temp blogs)
        setBlogs(tempBlogs);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogDetails();
  }, []);

  // ✅ Skeleton loader while fetching
  if (loading) {
    return (
      <div className="flex flex-col md:flex-row justify-center">
        <div className="bg-white border rounded-lg md:p-6 shadow-md w-96 md:w-3/4 md:ml-10 mt-20">
          <Skeleton animation="wave" height={60} />
          <Skeleton animation="wave" height={200} />
          <Skeleton animation="wave" height={20} width="80%" />
          <Skeleton animation="wave" height={200} />
          <Skeleton animation="wave" height={20} width="80%" />
          <Skeleton animation="wave" height={300} />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row justify-center">
      {/* Blog Content */}
      <div className="bg-white border rounded-lg md:p-6 shadow-md w-96 md:w-3/4 md:ml-10 mt-20">
        {blogs.length === 0 ? (
          <h2 className="p-3 text-xl font-medium text-center text-gray-500">
            No blog found 🚫
          </h2>
        ) : (
          blogs.map((blog, idx) => (
            <div key={idx}>
              <h2 className="p-3 text-4xl font-medium text-center">{blog.heading}</h2>

              <div>
                {blog.sections?.map((section, index) => (
                  <div key={index}>
                    {/* Paragraphs */}
                    {section.paragraphs?.map((paragraph, pIndex) => (
                      <div className="m-5" key={pIndex}>
                        <p className="text-justify">{paragraph}</p>
                      </div>
                    ))}

                    {/* Images */}
                    {section.images && (
                      <div className="flex justify-center">
                        <img
                          src={section.images}
                          alt={`pic-${index}`}
                          className="rounded-lg shadow-md max-h-96 object-cover"
                        />
                      </div>
                    )}

                    {/* After Image Paragraphs */}
                    {section.afterImageParagraphs?.map((paragraph, pIndex) => (
                      <div className="m-5" key={pIndex}>
                        <p className="text-justify">{paragraph}</p>
                      </div>
                    ))}
                  </div>
                ))}

                {/* Videos */}
                {blog.videos && (
                  <div className="flex justify-center mb-10">
                    <div className="aspect-w-16 aspect-h-9 w-full max-w-3xl">
                      <iframe
                        title={`Blog Video ${idx}`}
                        className="w-full h-full rounded-lg"
                        src={blog.videos}
                        frameBorder="0"
                        allow="autoplay; encrypted-media"
                        allowFullScreen
                      ></iframe>
                    </div>
                  </div>
                )}
              </div>

              {/* Divider between multiple blogs */}
              {idx < blogs.length - 1 && <Divider className="my-6" />}
            </div>
          ))
        )}
      </div>

      {/* Sidebar */}
      <div className="bg-white hidden md:block border rounded-lg p-6 shadow-md ml-12 mt-20 md:mr-10 w-1/3 h-fit">
        <h3 className="p-3 text-2xl text-center">Explore Topics</h3>
        <Divider />
        <div className="m-9 text-center">
          <ul>
            {["Space", "Movies", "History", "Facts", "Do you Know?"].map((topic, i) => (
              <li
                key={i}
                className="p-3 text-lg font-light hover:text-blue-600 hover:underline"
              >
                <a href="@">{topic}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default BlogPost;
