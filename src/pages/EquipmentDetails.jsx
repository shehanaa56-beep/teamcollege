import React, { useState, useEffect } from "react";
import axios from 'axios';
import "./EquipmentDetails.css";

const EquipmentDetails = () => {
  const [equipments, setEquipments] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({
    name: '',
    image: '',
    category: '',
    quantity: 0,
    available: true,
    damage: '',
    use: '',
    description: ''
  });
  const [showAddForm, setShowAddForm] = useState(false);
  const [addForm, setAddForm] = useState({
    name: '',
    image: '',
    category: '',
    quantity: 0,
    available: true,
    damage: '',
    use: '',
    description: ''
  });

  useEffect(() => {
    fetchEquipments();
  }, []);

  const fetchEquipments = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/equipments');
      setEquipments(response.data);
    } catch (error) {
      console.error('Error fetching equipments:', error);
    }
  };

  const handleEdit = (equipment) => {
    setEditingId(equipment._id);
    setEditForm({
      name: equipment.name,
      image: equipment.image,
      category: equipment.category,
      quantity: equipment.quantity,
      available: equipment.available,
      damage: equipment.damage,
      use: equipment.use,
      description: equipment.description
    });
  };

  const handleSaveEdit = async () => {
    try {
      await axios.put(`http://localhost:5000/api/equipments/${editingId}`, editForm);
      setEditingId(null);
      fetchEquipments();
      alert('Equipment updated successfully!');
    } catch (error) {
      console.error('Error updating equipment:', error);
      alert('Error updating equipment');
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this equipment?")) {
      try {
        await axios.delete(`http://localhost:5000/api/equipments/${id}`);
        fetchEquipments();
        alert('Equipment deleted successfully!');
      } catch (error) {
        console.error('Error deleting equipment:', error);
        alert('Error deleting equipment');
      }
    }
  };

  const handleAddEquipment = async () => {
    try {
      await axios.post('http://localhost:5000/api/equipments', addForm);
      setShowAddForm(false);
      setAddForm({
        name: '',
        image: '',
        category: '',
        quantity: 0,
        available: true,
        damage: '',
        use: '',
        description: ''
      });
      fetchEquipments();
      alert('Equipment added successfully!');
    } catch (error) {
      console.error('Error adding equipment:', error);
      alert('Error adding equipment');
    }
  };

  const handleEditFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    setEditForm({
      ...editForm,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleAddFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    setAddForm({
      ...addForm,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  return (
    <div className="equipment-container">
      <h1>Equipment Management</h1>
      <button className="add-equipment-btn" onClick={() => setShowAddForm(!showAddForm)}>
        {showAddForm ? 'Cancel Add' : 'Add New Equipment'}
      </button>

      {showAddForm && (
        <div className="add-form">
          <h2>Add New Equipment</h2>
          <input type="text" name="name" placeholder="Name" value={addForm.name} onChange={handleAddFormChange} />
          <input type="text" name="image" placeholder="Image URL" value={addForm.image} onChange={handleAddFormChange} />
          <input type="text" name="category" placeholder="Category" value={addForm.category} onChange={handleAddFormChange} />
          <input type="number" name="quantity" placeholder="Quantity" value={addForm.quantity} onChange={handleAddFormChange} />
          <label>
            <input type="checkbox" name="available" checked={addForm.available} onChange={handleAddFormChange} />
            Available
          </label>
          <input type="text" name="damage" placeholder="Damage" value={addForm.damage} onChange={handleAddFormChange} />
          <input type="text" name="use" placeholder="Use" value={addForm.use} onChange={handleAddFormChange} />
          <textarea name="description" placeholder="Description" value={addForm.description} onChange={handleAddFormChange}></textarea>
          <button onClick={handleAddEquipment}>Add Equipment</button>
        </div>
      )}

      <table className="equipment-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Image</th>
            <th>Category</th>
            <th>Quantity</th>
            <th>Available</th>
            <th>Damage</th>
            <th>Use</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {equipments.map((equipment) => (
            <tr key={equipment._id}>
              <td>
                {editingId === equipment._id ? (
                  <input type="text" name="name" value={editForm.name} onChange={handleEditFormChange} />
                ) : (
                  equipment.name
                )}
              </td>
              <td>
                {editingId === equipment._id ? (
                  <input type="text" name="image" value={editForm.image} onChange={handleEditFormChange} />
                ) : (
                  <img src={equipment.image} alt={equipment.name} className="table-image" />
                )}
              </td>
              <td>
                {editingId === equipment._id ? (
                  <input type="text" name="category" value={editForm.category} onChange={handleEditFormChange} />
                ) : (
                  equipment.category
                )}
              </td>
              <td>
                {editingId === equipment._id ? (
                  <input type="number" name="quantity" value={editForm.quantity} onChange={handleEditFormChange} />
                ) : (
                  equipment.quantity
                )}
              </td>
              <td>
                {editingId === equipment._id ? (
                  <input type="checkbox" name="available" checked={editForm.available} onChange={handleEditFormChange} />
                ) : (
                  equipment.available ? 'Yes' : 'No'
                )}
              </td>
              <td>
                {editingId === equipment._id ? (
                  <input type="text" name="damage" value={editForm.damage} onChange={handleEditFormChange} />
                ) : (
                  equipment.damage || 'None'
                )}
              </td>
              <td>
                {editingId === equipment._id ? (
                  <input type="text" name="use" value={editForm.use} onChange={handleEditFormChange} />
                ) : (
                  equipment.use || 'None'
                )}
              </td>
              <td>
                {editingId === equipment._id ? (
                  <textarea name="description" value={editForm.description} onChange={handleEditFormChange}></textarea>
                ) : (
                  equipment.description
                )}
              </td>
              <td>
                {editingId === equipment._id ? (
                  <>
                    <button className="save-btn" onClick={handleSaveEdit}>Save</button>
                    <button className="cancel-btn" onClick={handleCancelEdit}>Cancel</button>
                  </>
                ) : (
                  <>
                    <button className="edit-btn" onClick={() => handleEdit(equipment)}>Edit</button>
                    <button className="delete-btn" onClick={() => handleDelete(equipment._id)}>Delete</button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EquipmentDetails;
