import React, { useState, useEffect } from 'react';
import axios from 'axios';
import GlassButton from '../../components/GlassButton';
import './ManageBlogs.css';

const ManageBlogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingBlog, setEditingBlog] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    excerpt: '',
    author: 'Admin',
    published: true
  });
  const [imageUrl, setImageUrl] = useState('');

  useEffect(()=> {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/blogs/admin');
      setBlogs(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch blogs');
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleImageUrlChange = (e) => {
    setImageUrl(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const blogData = {
      title: formData.title,
      content: formData.content,
      excerpt: formData.excerpt,
      author: formData.author,
      published: formData.published,
      image: imageUrl
    };

    try {
      if (editingBlog) {
        await axios.put(`http://localhost:5000/api/blogs/${editingBlog._id}`, blogData);
      } else {
        await axios.post('http://localhost:5000/api/blogs', blogData);
      }

      fetchBlogs();
      resetForm();
    } catch (error) {
      console.error('Error saving blog:', error);
    }
  };

  const handleEdit = (blog) => {
    setEditingBlog(blog);
    setFormData({
      title: blog.title,
      content: blog.content,
      excerpt: blog.excerpt,
      author: blog.author,
      published: blog.published
    });
    setImageUrl(blog.image || '');
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this blog?')) {
      try {
        await axios.delete(`http://localhost:5000/api/blogs/${id}`);
        fetchBlogs();
      } catch (error) {
        console.error('Error deleting blog:', error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      content: '',
      excerpt: '',
      author: 'Admin',
      published: true
    });
    setImageUrl('');
    setEditingBlog(null);
    setShowForm(false);
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div>
      <h1 style={{ textAlign: 'center', margin: '2rem 0', color: '#fff' }}>Manage Blogs</h1>

      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <GlassButton variant="primary" onClick={() => setShowForm(true)}>
          + Add New Blog
        </GlassButton>
      </div>

      <div className="table-container">
        <table className="glass-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>Published</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {blogs.map((blog) => (
              <tr key={blog._id}>
                <td>{blog.title}</td>
                <td>{blog.author}</td>
                <td>{blog.published ? 'Yes' : 'No'}</td>
                <td>{new Date(blog.date).toLocaleDateString()}</td>
                <td>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <GlassButton variant="secondary" onClick={() => handleEdit(blog)}>Edit</GlassButton>
                    <GlassButton variant="secondary" onClick={() => handleDelete(blog._id)}>Delete</GlassButton>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showForm && (
        <div className="blog-form-modal">
          <div className="blog-form">
            <h2>{editingBlog ? 'Edit Blog' : 'Add New Blog'}</h2>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="title"
                placeholder="Blog Title"
                value={formData.title}
                onChange={handleInputChange}
                className="blog-title-input"
                required
              />
              <textarea
                name="excerpt"
                placeholder="Short excerpt (optional)"
                value={formData.excerpt}
                onChange={handleInputChange}
                className="blog-content-input"
                rows="3"
              />
              <textarea
                name="content"
                placeholder="Blog content"
                value={formData.content}
                onChange={handleInputChange}
                className="blog-content-input"
                required
              />
              <input
                type="text"
                name="author"
                placeholder="Author"
                value={formData.author}
                onChange={handleInputChange}
                className="blog-title-input"
              />
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ color: '#fff', marginRight: '1rem' }}>
                  <input
                    type="checkbox"
                    name="published"
                    checked={formData.published}
                    onChange={handleInputChange}
                  />
                  Published
                </label>
              </div>
              <input
                type="url"
                placeholder="Image URL (optional)"
                value={imageUrl}
                onChange={handleImageUrlChange}
                className="blog-title-input"
                style={{ marginBottom: '1rem' }}
              />
              <div className="form-buttons">
                <button type="submit" className="publish-btn">
                  {editingBlog ? 'Update' : 'Publish'}
                </button>
                <button type="button" onClick={resetForm} className="cancel-btn">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageBlogs;
