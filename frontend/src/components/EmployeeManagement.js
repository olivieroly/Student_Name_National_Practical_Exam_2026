import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './EmployeeManagement.css';

function EmployeeManagement({ user, onLogout }) {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [positions, setPositions] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    EmpFirstName: '',
    EmpLastName: '',
    EmpGender: '',
    EmpDateOfBirth: '',
    EmpEmail: '',
    EmpTelephone: '',
    EmpAddress: '',
    EmpHireDate: '',
    EmpStatus: 'Active',
    DepartID: '',
    PosID: ''
  });

  useEffect(() => {
    fetchEmployees();
    fetchDepartments();
    fetchPositions();
  }, []);

  useEffect(() => {
    if (searchTerm) {
      searchEmployees();
    } else {
      fetchEmployees();
    }
  }, [searchTerm]);

  const fetchEmployees = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/employees', {
        credentials: 'include'
      });
      const data = await response.json();
      setEmployees(data);
    } catch (error) {
      console.error('Error fetching employees:', error);
    }
  };

  const searchEmployees = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/employees?search=${searchTerm}`, {
        credentials: 'include'
      });
      const data = await response.json();
      setEmployees(data);
    } catch (error) {
      console.error('Error searching employees:', error);
    }
  };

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
      const url = editingEmployee
        ? `http://localhost:5000/api/employees/${editingEmployee.EmpID}`
        : 'http://localhost:5000/api/employees';
      
      const method = editingEmployee ? 'PUT' : 'POST';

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
        setEditingEmployee(null);
        resetForm();
        fetchEmployees();
      }
    } catch (error) {
      console.error('Error saving employee:', error);
    }
  };

  const handleEdit = (employee) => {
    setEditingEmployee(employee);
    setFormData({
      EmpFirstName: employee.EmpFirstName,
      EmpLastName: employee.EmpLastName,
      EmpGender: employee.EmpGender,
      EmpDateOfBirth: employee.EmpDateOfBirth,
      EmpEmail: employee.EmpEmail,
      EmpTelephone: employee.EmpTelephone,
      EmpAddress: employee.EmpAddress,
      EmpHireDate: employee.EmpHireDate,
      EmpStatus: employee.EmpStatus,
      DepartID: employee.DepartID,
      PosID: employee.PosID
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      try {
        const response = await fetch(`http://localhost:5000/api/employees/${id}`, {
          method: 'DELETE',
          credentials: 'include'
        });

        if (response.ok) {
          fetchEmployees();
        }
      } catch (error) {
        console.error('Error deleting employee:', error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      EmpFirstName: '',
      EmpLastName: '',
      EmpGender: '',
      EmpDateOfBirth: '',
      EmpEmail: '',
      EmpTelephone: '',
      EmpAddress: '',
      EmpHireDate: '',
      EmpStatus: 'Active',
      DepartID: '',
      PosID: ''
    });
  };

  const handleAddNew = () => {
    setEditingEmployee(null);
    resetForm();
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingEmployee(null);
    resetForm();
  };

  return (
    <div className="employee-management">
      <nav className="navbar">
        <div className="navbar-brand">Employee Management</div>
        <div className="navbar-nav">
          <Link to="/dashboard" className="nav-link">Dashboard</Link>
          <Link to="/employees" className="nav-link active">Employees</Link>
          <Link to="/departments" className="nav-link">Departments</Link>
          <Link to="/positions" className="nav-link">Positions</Link>
          <Link to="/reports" className="nav-link">Reports</Link>
          <button onClick={onLogout} className="logout-btn">Logout</button>
        </div>
      </nav>

      <div className="container">
        <div className="card">
          <div className="card-header">
            Employee Records
            <button className="btn btn-primary" onClick={handleAddNew}>Add Employee</button>
          </div>
          
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search employees by name, email, or phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Gender</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Department</th>
                <th>Position</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((employee) => (
                <tr key={employee.EmpID}>
                  <td>{employee.EmpFirstName} {employee.EmpLastName}</td>
                  <td>{employee.EmpGender}</td>
                  <td>{employee.EmpEmail}</td>
                  <td>{employee.EmpTelephone}</td>
                  <td>{employee.DepartName || 'N/A'}</td>
                  <td>{employee.PosName || 'N/A'}</td>
                  <td>
                    <span className={`status-badge ${employee.EmpStatus.toLowerCase()}`}>
                      {employee.EmpStatus}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn btn-primary" onClick={() => handleEdit(employee)}>Edit</button>
                      <button className="btn btn-danger" onClick={() => handleDelete(employee.EmpID)}>Delete</button>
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
              <h3 className="modal-title">{editingEmployee ? 'Edit Employee' : 'Add New Employee'}</h3>
              <button className="modal-close" onClick={handleCloseModal}>&times;</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>First Name *</label>
                <input
                  type="text"
                  name="EmpFirstName"
                  value={formData.EmpFirstName}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Last Name *</label>
                <input
                  type="text"
                  name="EmpLastName"
                  value={formData.EmpLastName}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Gender *</label>
                <select
                  name="EmpGender"
                  value={formData.EmpGender}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>
              <div className="form-group">
                <label>Date of Birth</label>
                <input
                  type="date"
                  name="EmpDateOfBirth"
                  value={formData.EmpDateOfBirth}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="EmpEmail"
                  value={formData.EmpEmail}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <label>Telephone</label>
                <input
                  type="text"
                  name="EmpTelephone"
                  value={formData.EmpTelephone}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <label>Address</label>
                <input
                  type="text"
                  name="EmpAddress"
                  value={formData.EmpAddress}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <label>Hire Date</label>
                <input
                  type="date"
                  name="EmpHireDate"
                  value={formData.EmpHireDate}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <label>Status *</label>
                <select
                  name="EmpStatus"
                  value={formData.EmpStatus}
                  onChange={handleInputChange}
                  required
                >
                  <option value="Active">Active</option>
                  <option value="on leave">On Leave</option>
                  <option value="left">Left</option>
                  <option value="blacklisted">Blacklisted</option>
                  <option value="deceased">Deceased</option>
                  <option value="on mission">On Mission</option>
                </select>
              </div>
              <div className="form-group">
                <label>Department</label>
                <select
                  name="DepartID"
                  value={formData.DepartID}
                  onChange={handleInputChange}
                >
                  <option value="">Select Department</option>
                  {departments.map((dept) => (
                    <option key={dept.DepartID} value={dept.DepartID}>
                      {dept.DepartName}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Position</label>
                <select
                  name="PosID"
                  value={formData.PosID}
                  onChange={handleInputChange}
                >
                  <option value="">Select Position</option>
                  {positions.map((pos) => (
                    <option key={pos.PosID} value={pos.PosID}>
                      {pos.PosName}
                    </option>
                  ))}
                </select>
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

export default EmployeeManagement;
