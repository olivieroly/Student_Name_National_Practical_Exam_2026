const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'hrms.db');
const db = new sqlite3.Database(dbPath);

const initializeTables = () => {
  db.serialize(() => {
    // Department table
    db.run(`CREATE TABLE IF NOT EXISTS Department (
      DepartID INTEGER PRIMARY KEY AUTOINCREMENT,
      DepartName TEXT NOT NULL UNIQUE
    )`);

    // Position table
    db.run(`CREATE TABLE IF NOT EXISTS Position (
      PosID INTEGER PRIMARY KEY AUTOINCREMENT,
      PosName TEXT NOT NULL UNIQUE,
      RequiredQualification TEXT
    )`);

    // Employee table
    db.run(`CREATE TABLE IF NOT EXISTS Employee (
      EmpID INTEGER PRIMARY KEY AUTOINCREMENT,
      EmpFirstName TEXT NOT NULL,
      EmpLastName TEXT NOT NULL,
      EmpGender TEXT NOT NULL,
      EmpDateOfBirth TEXT,
      EmpEmail TEXT UNIQUE,
      EmpTelephone TEXT,
      EmpAddress TEXT,
      EmpHireDate TEXT,
      EmpStatus TEXT NOT NULL,
      DepartID INTEGER,
      PosID INTEGER,
      FOREIGN KEY (DepartID) REFERENCES Department(DepartID),
      FOREIGN KEY (PosID) REFERENCES Position(PosID)
    )`);

    // Users table
    db.run(`CREATE TABLE IF NOT EXISTS Users (
      UserID INTEGER PRIMARY KEY AUTOINCREMENT,
      UserName TEXT NOT NULL UNIQUE,
      Password TEXT NOT NULL,
      EmpID INTEGER,
      FOREIGN KEY (EmpID) REFERENCES Employee(EmpID)
    )`, (err) => {
      if (err) {
        console.error('Error creating Users table:', err);
      } else {
        // Insert sample data after all tables are created
        insertSampleData();
      }
    });
  });
};

const insertSampleData = () => {
  // Check if departments exist
  db.get('SELECT COUNT(*) as count FROM Department', (err, row) => {
    if (err) {
      console.error('Error checking departments:', err);
      return;
    }
    if (row && row.count === 0) {
      const departments = [
        ['Human Resources'],
        ['Finance'],
        ['IT'],
        ['Operations'],
        ['Sales']
      ];
      
      const deptStmt = db.prepare('INSERT INTO Department (DepartName) VALUES (?)');
      departments.forEach(dept => deptStmt.run(dept));
      deptStmt.finalize();
    }
  });

  // Check if positions exist
  db.get('SELECT COUNT(*) as count FROM Position', (err, row) => {
    if (err) {
      console.error('Error checking positions:', err);
      return;
    }
    if (row && row.count === 0) {
      const positions = [
        ['Manager', 'Bachelor\'s Degree'],
        ['Assistant', 'High School Diploma'],
        ['Developer', 'Bachelor\'s in Computer Science'],
        ['Accountant', 'Bachelor\'s in Accounting'],
        ['Sales Representative', 'High School Diploma']
      ];
      
      const posStmt = db.prepare('INSERT INTO Position (PosName, RequiredQualification) VALUES (?, ?)');
      positions.forEach(pos => posStmt.run(pos));
      posStmt.finalize();
    }
  });

  // Check if users exist
  db.get('SELECT COUNT(*) as count FROM Users', (err, row) => {
    if (err) {
      console.error('Error checking users:', err);
      return;
    }
    if (row && row.count === 0) {
      // Create a sample employee first
      db.run(`INSERT INTO Employee (EmpFirstName, EmpLastName, EmpGender, EmpDateOfBirth, EmpEmail, EmpTelephone, EmpAddress, EmpHireDate, EmpStatus, DepartID, PosID) 
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        ['Admin', 'User', 'Male', '1990-01-01', 'admin@hrms.com', '0788123456', 'Kigali', '2020-01-01', 'Active', 1, 1],
        function(err) {
          if (!err) {
            // Create admin user
            db.run('INSERT INTO Users (UserName, Password, EmpID) VALUES (?, ?, ?)',
              ['admin', 'admin123', this.lastID]);
          }
        }
      );
    }
  });
};

// Department operations
const getAllDepartments = (callback) => {
  db.all('SELECT * FROM Department ORDER BY DepartName', callback);
};

const createDepartment = (name, callback) => {
  db.run('INSERT INTO Department (DepartName) VALUES (?)', [name], function(err) {
    callback(err, this);
  });
};

const updateDepartment = (id, name, callback) => {
  db.run('UPDATE Department SET DepartName = ? WHERE DepartID = ?', [name, id], callback);
};

const deleteDepartment = (id, callback) => {
  db.run('DELETE FROM Department WHERE DepartID = ?', [id], callback);
};

// Position operations
const getAllPositions = (callback) => {
  db.all('SELECT * FROM Position ORDER BY PosName', callback);
};

const createPosition = (name, qualification, callback) => {
  db.run('INSERT INTO Position (PosName, RequiredQualification) VALUES (?, ?)', 
    [name, qualification], function(err) {
    callback(err, this);
  });
};

const updatePosition = (id, name, qualification, callback) => {
  db.run('UPDATE Position SET PosName = ?, RequiredQualification = ? WHERE PosID = ?', 
    [name, qualification, id], callback);
};

const deletePosition = (id, callback) => {
  db.run('DELETE FROM Position WHERE PosID = ?', [id], callback);
};

// Employee operations
const getAllEmployees = (callback) => {
  db.all(`SELECT e.*, d.DepartName, p.PosName 
          FROM Employee e 
          LEFT JOIN Department d ON e.DepartID = d.DepartID 
          LEFT JOIN Position p ON e.PosID = p.PosID 
          ORDER BY e.EmpLastName`, callback);
};

const getEmployeeById = (id, callback) => {
  db.get(`SELECT e.*, d.DepartName, p.PosName 
          FROM Employee e 
          LEFT JOIN Department d ON e.DepartID = d.DepartID 
          LEFT JOIN Position p ON e.PosID = p.PosID 
          WHERE e.EmpID = ?`, [id], callback);
};

const searchEmployees = (searchTerm, callback) => {
  const term = `%${searchTerm}%`;
  db.all(`SELECT e.*, d.DepartName, p.PosName 
          FROM Employee e 
          LEFT JOIN Department d ON e.DepartID = d.DepartID 
          LEFT JOIN Position p ON e.PosID = p.PosID 
          WHERE e.EmpFirstName LIKE ? 
             OR e.EmpLastName LIKE ? 
             OR e.EmpEmail LIKE ? 
             OR e.EmpTelephone LIKE ?
          ORDER BY e.EmpLastName`, 
    [term, term, term, term], callback);
};

const createEmployee = (employee, callback) => {
  const { EmpFirstName, EmpLastName, EmpGender, EmpDateOfBirth, EmpEmail, 
          EmpTelephone, EmpAddress, EmpHireDate, EmpStatus, DepartID, PosID } = employee;
  
  db.run(`INSERT INTO Employee (EmpFirstName, EmpLastName, EmpGender, EmpDateOfBirth, EmpEmail, 
                                 EmpTelephone, EmpAddress, EmpHireDate, EmpStatus, DepartID, PosID) 
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [EmpFirstName, EmpLastName, EmpGender, EmpDateOfBirth, EmpEmail, 
     EmpTelephone, EmpAddress, EmpHireDate, EmpStatus, DepartID, PosID],
    function(err) {
      callback(err, this);
    }
  );
};

const updateEmployee = (id, employee, callback) => {
  const { EmpFirstName, EmpLastName, EmpGender, EmpDateOfBirth, EmpEmail, 
          EmpTelephone, EmpAddress, EmpHireDate, EmpStatus, DepartID, PosID } = employee;
  
  db.run(`UPDATE Employee SET EmpFirstName = ?, EmpLastName = ?, EmpGender = ?, EmpDateOfBirth = ?, 
                             EmpEmail = ?, EmpTelephone = ?, EmpAddress = ?, EmpHireDate = ?, 
                             EmpStatus = ?, DepartID = ?, PosID = ? 
          WHERE EmpID = ?`,
    [EmpFirstName, EmpLastName, EmpGender, EmpDateOfBirth, EmpEmail, 
     EmpTelephone, EmpAddress, EmpHireDate, EmpStatus, DepartID, PosID, id],
    callback
  );
};

const deleteEmployee = (id, callback) => {
  db.run('DELETE FROM Employee WHERE EmpID = ?', [id], callback);
};

// User operations
const getUserByUsername = (username, callback) => {
  db.get('SELECT * FROM Users WHERE UserName = ?', [username], callback);
};

const getAllUsers = (callback) => {
  db.all(`SELECT u.*, e.EmpFirstName, e.EmpLastName 
          FROM Users u 
          LEFT JOIN Employee e ON u.EmpID = e.EmpID`, callback);
};

const createUser = (username, password, empId, callback) => {
  db.run('INSERT INTO Users (UserName, Password, EmpID) VALUES (?, ?, ?)',
    [username, password, empId], function(err) {
    callback(err, this);
  });
};

// Report operations
const getEmployeesOnLeaveByDepartment = (callback) => {
  db.all(`SELECT d.DepartName, 
                 COUNT(e.EmpID) as TotalOnLeave,
                 GROUP_CONCAT(e.EmpFirstName || ' ' || e.EmpLastName, ', ') as Employees
          FROM Department d
          LEFT JOIN Employee e ON d.DepartID = e.DepartID AND e.EmpStatus = 'on leave'
          GROUP BY d.DepartID, d.DepartName
          HAVING TotalOnLeave > 0
          ORDER BY d.DepartName`, callback);
};

module.exports = {
  initializeTables,
  getAllDepartments,
  createDepartment,
  updateDepartment,
  deleteDepartment,
  getAllPositions,
  createPosition,
  updatePosition,
  deletePosition,
  getAllEmployees,
  getEmployeeById,
  searchEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  getUserByUsername,
  getAllUsers,
  createUser,
  getEmployeesOnLeaveByDepartment
};
