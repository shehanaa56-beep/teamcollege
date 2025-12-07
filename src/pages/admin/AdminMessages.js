import React, { useState, useEffect } from 'react';
import axios from 'axios';
import GlassButton from '../../components/GlassButton';

const AdminMessages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/contact-messages');
      setMessages(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch messages');
      setLoading(false);
    }
  };

  const handleDelete = (id) => {
    setMessages(messages.filter(m => m._id !== id));
  };

  if (loading) return <div style={{ color: '#fff', textAlign: 'center', marginTop: '2rem' }}>Loading messages...</div>;
  if (error) return <div style={{ color: '#ff6b9d', textAlign: 'center', marginTop: '2rem' }}>{error}</div>;

  return (
    <div>
      <h1 style={{ textAlign: 'center', margin: '2rem 0', color: '#fff' }}>Manage Contact Messages</h1>

      <div className="table-container">
        <table className="glass-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Message</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {messages.map((message) => (
              <tr key={message._id}>
                <td>{message.name}</td>
                <td>{message.email}</td>
                <td style={{ maxWidth: '300px', overflow: 'hidden', textOverflow: 'ellipsis' }}>{message.message}</td>
                <td>{new Date(message.createdAt).toLocaleDateString()}</td>
                <td>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <GlassButton variant="secondary">View</GlassButton>
                    <GlassButton variant="secondary" onClick={() => handleDelete(message._id)}>Delete</GlassButton>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminMessages;
