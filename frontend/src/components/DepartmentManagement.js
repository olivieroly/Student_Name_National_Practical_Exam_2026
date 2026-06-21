import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function DepartmentManagement({ user, onLogout }) {
  const [departments, setDepartments] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingDept, setEditingDept] = useState(null);
  const [formData, setFormData] = useState({ DepartName: '' });

  useEffect(() => {
    fetchDepartments();
  }, []);

  const fetchDepartments = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/departments', {
        credentials: 'include'
      });
      const data = await response.json();
      setDepartments(data);
    } catch (error) {
      console.error('Error fetching departments:', error);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ DepartName: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = editingDept
        ? `http://localhost:5000/api/departments/${editingDept.DepartID}`
        : 'http://localhost:5000/api/departments';
      
      const method = editingDept ? 'PUT' : 'POST';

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
        setEditingDept(null);
        setFormData({ DepartName: '' });
        fetchDepartments();
      }
    } catch (error) {
      console.error('Error saving department:', error);
    }
  };

  const handleEdit = (dept) => {
    setEditingDept(dept);
    setFormData({ DepartName: dept.DepartName });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this department?')) {
      try {
        const response = await fetch(`http://localhost:5000/api/departments/${id}`, {
          method: 'DELETE',
          credentials: 'include'
        });

        if (response.ok) {
          fetchDepartments();
        }
      } catch (error) {
        console.error('Error deleting department:', error);
      }
    }
  };

  const handleAddNew = () => {
    setEditingDept(null);
    setFormData({ DepartName: '' });
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingDept(null);
    setFormData({ DepartName: '' });
  };

  return (
    <div className="department-management">
      <nav className="navbar">
        <div className="navbar-brand">Department Management</div>
        <div className="navbar-nav">
          <Link to="/dashboard" className="nav-link">Dashboard</Link>
          <Link to="/employees" className="nav-link">Employees</Link>
          <Link to="/departments" className="nav-link active">Departments</Link>
          <Link to="/positions" className="nav-link">Positions</Link>
          <Link to="/reports" className="nav-link">Reports</Link>
          <button onClick={onLogout} className="logout-btn">Logout</button>
        </div>
      </nav>

      <div className="container">
        <div className="card">
          <div className="card-header">
            Department Records
            <button className="btn btn-primary" onClick={handleAddNew}>Add Department</button>
          </div>

          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Department Name</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {departments.map((dept) => (
                <tr key={dept.DepartID}>
                  <td>{dept.DepartID}</td>
                  <td>{dept.DepartName}</td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn btn-primary" onClick={() => handleEdit(dept)}>Edit</button>
                      <button className="btn btn-danger" onClick={() => handleDelete(dept.DepartID)}>Delete</button>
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
              <h3 className="modal-title">{editingDept ? 'Edit Department' : 'Add New Department'}</h3>
              <button className="modal-close" onClick={handleCloseModal}>&times;</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Department Name *</label>
                <input
                  type="text"
                  name="DepartName"
                  value={formData.DepartName}
                  onChange={handleInputChange}
                  required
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

export default DepartmentManagement;
