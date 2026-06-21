import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Report.css';

function Report({ user, onLogout }) {
  const [reportData, setReportData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReport();
  }, []);

  const fetchReport = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/reports/employees-on-leave', {
        credentials: 'include'
      });
      const data = await response.json();
      setReportData(data);
    } catch (error) {
      console.error('Error fetching report:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="report">
      <nav className="navbar">
        <div className="navbar-brand">Employee Status Report</div>
        <div className="navbar-nav">
          <Link to="/dashboard" className="nav-link">Dashboard</Link>
          <Link to="/employees" className="nav-link">Employees</Link>
          <Link to="/departments" className="nav-link">Departments</Link>
          <Link to="/positions" className="nav-link">Positions</Link>
          <Link to="/reports" className="nav-link active">Reports</Link>
          <button onClick={onLogout} className="logout-btn">Logout</button>
        </div>
      </nav>

      <div className="container">
        <div className="card">
          <div className="card-header">
            Employees on Leave by Department
            <button className="btn btn-secondary" onClick={handlePrint}>Print Report</button>
          </div>

          <div className="report-info">
            <p><strong>Report Type:</strong> Employee Status Report</p>
            <p><strong>Status Filter:</strong> On Leave</p>
            <p><strong>Generated:</strong> {new Date().toLocaleString()}</p>
          </div>

          {loading ? (
            <p>Loading report...</p>
          ) : reportData.length === 0 ? (
            <div className="no-data">
              <p>No employees currently on leave.</p>
            </div>
          ) : (
            <div className="report-content">
              <table className="report-table">
                <thead>
                  <tr>
                    <th>Department</th>
                    <th>Total on Leave</th>
                    <th>Employees</th>
                  </tr>
                </thead>
                <tbody>
                  {reportData.map((dept, index) => (
                    <tr key={index}>
                      <td>{dept.DepartName}</td>
                      <td className="total-count">{dept.TotalOnLeave}</td>
                      <td className="employee-list">{dept.Employees}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="total-row">
                    <td><strong>Grand Total</strong></td>
                    <td className="total-count">
                      <strong>{reportData.reduce((sum, dept) => sum + dept.TotalOnLeave, 0)}</strong>
                    </td>
                    <td></td>
                  </tr>
                </tfoot>
              </table>

              <div className="report-summary">
                <div className="summary-card">
                  <h3>Summary</h3>
                  <p>Total Departments with Employees on Leave: <strong>{reportData.length}</strong></p>
                  <p>Total Employees on Leave: <strong>{reportData.reduce((sum, dept) => sum + dept.TotalOnLeave, 0)}</strong></p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="card">
          <div className="card-header">Report Instructions</div>
          <div className="instructions">
            <p>This report displays all employees currently on leave, organized by their departments.</p>
            <ul>
              <li>The report shows each department that has employees on leave</li>
              <li>Total count of employees on leave per department is displayed</li>
              <li>List of employee names is shown for each department</li>
              <li>Grand total is calculated at the bottom</li>
              <li>Use the "Print Report" button to generate a printable version</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Report;
