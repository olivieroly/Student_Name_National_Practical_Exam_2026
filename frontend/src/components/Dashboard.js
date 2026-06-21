import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Dashboard.css';

function Dashboard({ user, onLogout }) {
  const [stats, setStats] = useState({
    totalEmployees: 0,
    totalDepartments: 0,
    totalPositions: 0,
    employeesOnLeave: 0
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [empRes, deptRes, posRes, leaveRes] = await Promise.all([
        fetch('http://localhost:5000/api/employees', { credentials: 'include' }),
        fetch('http://localhost:5000/api/departments', { credentials: 'include' }),
        fetch('http://localhost:5000/api/positions', { credentials: 'include' }),
        fetch('http://localhost:5000/api/reports/employees-on-leave', { credentials: 'include' })
      ]);

      const employees = await empRes.json();
      const departments = await deptRes.json();
      const positions = await posRes.json();
      const leaveReport = await leaveRes.json();

      const totalOnLeave = leaveReport.reduce((sum, dept) => sum + dept.TotalOnLeave, 0);

      setStats({
        totalEmployees: employees.length,
        totalDepartments: departments.length,
        totalPositions: positions.length,
        employeesOnLeave: totalOnLeave
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  return (
    <div className="dashboard">
      <nav className="navbar">
        <div className="navbar-brand">HRMS Dashboard</div>
        <div className="navbar-nav">
          <Link to="/dashboard" className="nav-link active">Dashboard</Link>
          <Link to="/employees" className="nav-link">Employees</Link>
          <Link to="/departments" className="nav-link">Departments</Link>
          <Link to="/positions" className="nav-link">Positions</Link>
          <Link to="/reports" className="nav-link">Reports</Link>
          <button onClick={onLogout} className="logout-btn">Logout</button>
        </div>
      </nav>

      <div className="container">
        <div className="card">
          <div className="card-header">Welcome, {user?.username || 'User'}</div>
          <p style={{color: '#666', marginBottom: '20px'}}>
            DAB Enterprise LTD - Human Resource Management System
          </p>
        </div>

        <div className="dashboard-stats">
          <div className="stat-card">
            <div className="stat-number">{stats.totalEmployees}</div>
            <div className="stat-label">Total Employees</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{stats.totalDepartments}</div>
            <div className="stat-label">Departments</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{stats.totalPositions}</div>
            <div className="stat-label">Positions</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{stats.employeesOnLeave}</div>
            <div className="stat-label">Employees on Leave</div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">Quick Actions</div>
          <div style={{display: 'flex', gap: '10px', flexWrap: 'wrap'}}>
            <Link to="/employees" className="btn btn-primary">Manage Employees</Link>
            <Link to="/departments" className="btn btn-success">Manage Departments</Link>
            <Link to="/positions" className="btn btn-secondary">Manage Positions</Link>
            <Link to="/reports" className="btn btn-primary">View Reports</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
