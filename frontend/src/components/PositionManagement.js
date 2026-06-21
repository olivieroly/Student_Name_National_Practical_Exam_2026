import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function PositionManagement({ user, onLogout }) {
  const [positions, setPositions] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingPos, setEditingPos] = useState(null);
  const [formData, setFormData] = useState({ PosName: '', RequiredQualification: '' });

  useEffect(() => {
    fetchPositions();
  }, []);

  const fetchPositions = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/positions', {
        credentials: 'include'
      });
      const data = await response.json();
      setPositions(data);
    } catch (error) {
      console.error('Error fetching positions:', error);
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = editingPos
        ? `http://localhost:5000/api/positions/${editingPos.PosID}`
        : 'http://localhost:5000/api/positions';
      
      const method = editingPos ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setShowModal(false);
        setEditingPos(null);
        setFormData({ PosName: '', RequiredQualification: '' });
        fetchPositions();
      }
    } catch (error) {
      console.error('Error saving position:', error);
    }
  };

  const handleEdit = (pos) => {
    setEditingPos(pos);
    setFormData({
      PosName: pos.PosName,
      RequiredQualification: pos.RequiredQualification || ''
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this position?')) {
      try {
        const response = await fetch(`http://localhost:5000/api/positions/${id}`, {
          method: 'DELETE',
          credentials: 'include'
        });

        if (response.ok) {
          fetchPositions();
        }
      } catch (error) {
        console.error('Error deleting position:', error);
      }
    }
  };

  const handleAddNew = () => {
    setEditingPos(null);
    setFormData({ PosName: '', RequiredQualification: '' });
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingPos(null);
    setFormData({ PosName: '', RequiredQualification: '' });
  };

  return (
    <div className="position-management">
      <nav className="navbar">
        <div className="navbar-brand">Position Management</div>
        <div className="navbar-nav">
          <Link to="/dashboard" className="nav-link">Dashboard</Link>
          <Link to="/employees" className="nav-link">Employees</Link>
          <Link to="/departments" className="nav-link">Departments</Link>
          <Link to="/positions" className="nav-link active">Positions</Link>
          <Link to="/reports" className="nav-link">Reports</Link>
          <button onClick={onLogout} className="logout-btn">Logout</button>
        </div>
      </nav>

      <div className="container">
        <div className="card">
          <div className="card-header">
            Position Records
            <button className="btn btn-primary" onClick={handleAddNew}>Add Position</button>
          </div>

          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Position Name</th>
                <th>Required Qualification</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {positions.map((pos) => (
                <tr key={pos.PosID}>
                  <td>{pos.PosID}</td>
                  <td>{pos.PosName}</td>
                  <td>{pos.RequiredQualification || 'N/A'}</td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn btn-primary" onClick={() => handleEdit(pos)}>Edit</button>
                      <button className="btn btn-danger" onClick={() => handleDelete(pos.PosID)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3 className="modal-title">{editingPos ? 'Edit Position' : 'Add New Position'}</h3>
              <button className="modal-close" onClick={handleCloseModal}>&times;</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Position Name *</label>
                <input
                  type="text"
                  name="PosName"
                  value={formData.PosName}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Required Qualification</label>
                <input
                  type="text"
                  name="RequiredQualification"
                  value={formData.RequiredQualification}
                  onChange={handleInputChange}
                />
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={handleCloseModal}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default PositionManagement;
