import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Blog.css';

const Blog = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/blogs');
      setBlogs(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch blogs');
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading blogs...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="blog-container">
      <h1 className="blog-title">Blogs</h1>

      <div className="blog-grid">
        {blogs.map((blog) => (
          <div key={blog._id} className="blog-card">
            {blog.image && (
              <img
                src={blog.image.startsWith('http') ? blog.image : `http://localhost:5000${blog.image}`}
                alt={blog.title}
                className="blog-card-image"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            )}
            <h2 className="blog-card-title">{blog.title}</h2>
            <p className="blog-card-description">{blog.excerpt || blog.content.substring(0, 150) + '...'}</p>
            <div className="blog-card-meta">
              <span className="blog-author">By {blog.author}</span>
              <span className="blog-date">{new Date(blog.date).toLocaleDateString()}</span>
            </div>
          </div>
        ))}
      </div>

      {blogs.length === 0 && !loading && (
        <div className="no-blogs">
          <p>No blogs available yet. Check back soon!</p>
        </div>
      )}
    </div>
  );
};

export default Blog;
