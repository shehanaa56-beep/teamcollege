import React, { useState } from 'react';
import GlassButton from '../../components/GlassButton';

const ManageServices = () => {
  const [services, setServices] = useState([
    { id: 1, name: 'Web Development', desc: 'Custom websites and web applications.' },
    { id: 2, name: 'Mobile App Development', desc: 'Cross-platform mobile apps.' },
    { id: 3, name: 'UI/UX Design', desc: 'Intuitive designs for better UX.' },
  ]);
  const [newService, setNewService] = useState({ name: '', desc: '' });
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({ name: '', desc: '' });

  const handleAddService = (e) => {
    e.preventDefault();
    if (newService.name && newService.desc) {
      setServices([...services, { id: Date.now(), ...newService }]);
      setNewService({ name: '', desc: '' });
    }
  };

  const handleEdit = (service) => {
    setEditingId(service.id);
    setEditData({ name: service.name, desc: service.desc });
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    setServices(services.map(s => s.id === editingId ? { ...s, ...editData } : s));
    setEditingId(null);
    setEditData({ name: '', desc: '' });
  };

  const handleDelete = (id) => {
    setServices(services.filter(s => s.id !== id));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (editingId) {
      setEditData({ ...editData, [name]: value });
    } else {
      setNewService({ ...newService, [name]: value });
    }
  };

  return (
    <div>
      <h1 style={{ textAlign: 'center', margin: '2rem 0', color: '#fff' }}>Manage Services</h1>
      
      {/* Add New Service Form */}
      <section className="glass-form" style={{ maxWidth: '600px', margin: '0 auto 4rem' }}>
        <h2>Add New Service</h2>
        <form onSubmit={handleAddService}>
          <input
            type="text"
            name="name"
            placeholder="Service Name"
            value={newService.name}
            onChange={handleChange}
            required
          />
          <textarea
            name="desc"
            placeholder="Service Description"
            value={newService.desc}
            onChange={handleChange}
            rows="3"
            required
          />
          <GlassButton type="submit" style={{ width: '100%' }}>Add Service</GlassButton>
        </form>
      </section>

      {/* Services List */}
      <section className="services-grid">
        {services.map((service) => (
          <div key={service.id} className="glass-card">
            {editingId === service.id ? (
              <div>
                <input
                  type="text"
                  name="name"
                  value={editData.name}
                  onChange={handleChange}
                  style={{ marginBottom: '0.5rem', width: '100%' }}
                />
                <textarea
                  name="desc"
                  value={editData.desc}
                  onChange={handleChange}
                  rows="2"
                  style={{ marginBottom: '1rem', width: '100%' }}
                />
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <GlassButton onClick={handleUpdate}>Update</GlassButton>
                  <GlassButton variant="secondary" onClick={() => setEditingId(null)}>Cancel</GlassButton>
                </div>
              </div>
            ) : (
              <div>
                <h3>{service.name}</h3>
                <p>{service.desc}</p>
                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                  <GlassButton onClick={() => handleEdit(service)}>Edit</GlassButton>
                  <GlassButton variant="secondary" onClick={() => handleDelete(service.id)}>Delete</GlassButton>
                </div>
              </div>
            )}
          </div>
        ))}
      </section>
    </div>
  );
};

export default ManageServices;
