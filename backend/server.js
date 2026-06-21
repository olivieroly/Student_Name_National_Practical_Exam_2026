const express = require('express');
const cors = require('cors');
const session = require('express-session');
const bodyParser = require('body-parser');
const db = require('./database');

const app = express();
const PORT = 5000;

app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
app.use(bodyParser.json());
app.use(session({
  secret: 'hrms-secret-key-2026',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false,
    maxAge: 24 * 60 * 60 * 1000 // 24 hours
  }
}));

// Initialize database tables
db.initializeTables();

// Auth routes
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  
  db.getUserByUsername(username, (err, user) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    if (user.Password === password) {
      req.session.userId = user.UserID;
      req.session.username = user.UserName;
      req.session.empId = user.EmpID;
      res.json({ 
        success: true, 
        user: { 
          userId: user.UserID, 
          username: user.UserName,
          empId: user.EmpID 
        } 
      });
    } else {
      res.status(401).json({ error: 'Invalid credentials' });
    }
  });
});

app.post('/api/logout', (req, res) => {
  req.session.destroy();
  res.json({ success: true });
});

app.get('/api/check-auth', (req, res) => {
  if (req.session.userId) {
    res.json({ 
      authenticated: true, 
      user: { 
        userId: req.session.userId, 
        username: req.session.username,
        empId: req.session.empId 
      } 
    });
  } else {
    res.json({ authenticated: false });
  }
});

// Department routes
app.get('/api/departments', (req, res) => {
  db.getAllDepartments((err, departments) => {
    if (err) {
      res.status(500).json({ error: 'Database error' });
    } else {
      res.json(departments);
    }
  });
});

app.post('/api/departments', (req, res) => {
  const { DepartName } = req.body;
  db.createDepartment(DepartName, (err, result) => {
    if (err) {
      res.status(500).json({ error: 'Database error' });
    } else {
      res.json({ success: true, id: result.insertId });
    }
  });
});

app.put('/api/departments/:id', (req, res) => {
  const { id } = req.params;
  const { DepartName } = req.body;
  db.updateDepartment(id, DepartName, (err) => {
    if (err) {
      res.status(500).json({ error: 'Database error' });
    } else {
      res.json({ success: true });
    }
  });
});

app.delete('/api/departments/:id', (req, res) => {
  const { id } = req.params;
  db.deleteDepartment(id, (err) => {
    if (err) {
      res.status(500).json({ error: 'Database error' });
    } else {
      res.json({ success: true });
    }
  });
});

// Position routes
app.get('/api/positions', (req, res) => {
  db.getAllPositions((err, positions) => {
    if (err) {
      res.status(500).json({ error: 'Database error' });
    } else {
      res.json(positions);
    }
  });
});

app.post('/api/positions', (req, res) => {
  const { PosName, RequiredQualification } = req.body;
  db.createPosition(PosName, RequiredQualification, (err, result) => {
    if (err) {
      res.status(500).json({ error: 'Database error' });
    } else {
      res.json({ success: true, id: result.insertId });
    }
  });
});

app.put('/api/positions/:id', (req, res) => {
  const { id } = req.params;
  const { PosName, RequiredQualification } = req.body;
  db.updatePosition(id, PosName, RequiredQualification, (err) => {
    if (err) {
      res.status(500).json({ error: 'Database error' });
    } else {
      res.json({ success: true });
    }
  });
});

app.delete('/api/positions/:id', (req, res) => {
  const { id } = req.params;
  db.deletePosition(id, (err) => {
    if (err) {
      res.status(500).json({ error: 'Database error' });
    } else {
      res.json({ success: true });
    }
  });
});

// Employee routes
app.get('/api/employees', (req, res) => {
  const { search } = req.query;
  if (search) {
    db.searchEmployees(search, (err, employees) => {
      if (err) {
        res.status(500).json({ error: 'Database error' });
      } else {
        res.json(employees);
      }
    });
  } else {
    db.getAllEmployees((err, employees) => {
      if (err) {
        res.status(500).json({ error: 'Database error' });
      } else {
        res.json(employees);
      }
    });
  }
});

app.get('/api/employees/:id', (req, res) => {
  const { id } = req.params;
  db.getEmployeeById(id, (err, employee) => {
    if (err) {
      res.status(500).json({ error: 'Database error' });
    } else {
      res.json(employee);
    }
  });
});

app.post('/api/employees', (req, res) => {
  const employee = req.body;
  db.createEmployee(employee, (err, result) => {
    if (err) {
      res.status(500).json({ error: 'Database error' });
    } else {
      res.json({ success: true, id: result.insertId });
    }
  });
});

app.put('/api/employees/:id', (req, res) => {
  const { id } = req.params;
  const employee = req.body;
  db.updateEmployee(id, employee, (err) => {
    if (err) {
      res.status(500).json({ error: 'Database error' });
    } else {
      res.json({ success: true });
    }
  });
});

app.delete('/api/employees/:id', (req, res) => {
  const { id } = req.params;
  db.deleteEmployee(id, (err) => {
    if (err) {
      res.status(500).json({ error: 'Database error' });
    } else {
      res.json({ success: true });
    }
  });
});

// Employee Status Report
app.get('/api/reports/employees-on-leave', (req, res) => {
  db.getEmployeesOnLeaveByDepartment((err, report) => {
    if (err) {
      res.status(500).json({ error: 'Database error' });
    } else {
      res.json(report);
    }
  });
});

// User routes
app.get('/api/users', (req, res) => {
  db.getAllUsers((err, users) => {
    if (err) {
      res.status(500).json({ error: 'Database error' });
    } else {
      res.json(users);
    }
  });
});

app.post('/api/users', (req, res) => {
  const { UserName, Password, EmpID } = req.body;
  db.createUser(UserName, Password, EmpID, (err, result) => {
    if (err) {
      res.status(500).json({ error: 'Database error' });
    } else {
      res.json({ success: true, id: result.insertId });
    }
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
