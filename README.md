# HRMS - Human Resource Management System

## Project Overview

This is a web-based Human Resource Management System (HRMS) developed for DAB Enterprise LTD, a building tools and construction materials company located in Kigali City, Rwanda. The system manages employee records, departments, positions, and user authentication with session-based login.

## Technology Stack

### Backend
- Node.js
- Express.js
- SQLite3 (Database)
- Express Session (Session Management)
- CORS
- Body Parser

### Frontend
- React.js
- React Router DOM
- Axios (HTTP Client)

## Features

### 1. Authentication
- Session-based login system
- Secure user authentication
- Default credentials: admin / admin123

### 2. Employee Management
- Create, Read, Update, Delete (CRUD) operations
- Search employees by name, email, or phone
- Assign departments and positions
- Track employee status (Active, On Leave, Left, Blacklisted, Deceased, On Mission)

### 3. Department Management
- Manage company departments
- CRUD operations for departments

### 4. Position Management
- Manage job positions
- Define required qualifications
- CRUD operations for positions

### 5. Reports
- Employee Status Report showing employees on leave
- Organized by department
- Printable format
- Summary statistics

### 6. Responsive Design
- Mobile-friendly interface
- Works on all screen sizes

## Database Schema

### Tables

#### Department
- DepartID (PK)
- DepartName

#### Position
- PosID (PK)
- PosName
- RequiredQualification

#### Employee
- EmpID (PK)
- EmpFirstName
- EmpLastName
- EmpGender
- EmpDateOfBirth
- EmpEmail
- EmpTelephone
- EmpAddress
- EmpHireDate
- EmpStatus
- DepartID (FK)
- PosID (FK)

#### Users
- UserID (PK)
- UserName
- Password
- EmpID (FK)

## Installation Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm (Node Package Manager)

### Setup Steps

1. **Navigate to the project directory**
   ```bash
   cd Student_Name_National_Practical_Exam_2026
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Start the Backend Server**
   ```bash
   cd ../backend
   npm start
   ```
   The backend will run on `http://localhost:5000`

5. **Start the Frontend Application** (in a new terminal)
   ```bash
   cd frontend
   npm start
   ```
   The frontend will run on `http://localhost:3000`

## Usage

### Login
1. Open your browser and navigate to `http://localhost:3000`
2. Use the default credentials:
   - Username: `admin`
   - Password: `admin123`

### Dashboard
- View statistics (total employees, departments, positions, employees on leave)
- Quick access to all management modules

### Employee Management
- Add new employees with complete details
- Edit existing employee information
- Delete employees
- Search employees by name, email, or phone
- Assign departments and positions
- Update employee status

### Department Management
- Add new departments
- Edit department names
- Delete departments

### Position Management
- Add new positions
- Edit position details
- Delete positions

### Reports
- View Employee Status Report
- Shows employees currently on leave
- Organized by department
- Print functionality available

## Project Structure

```
Student_Name_National_Practical_Exam_2026/
├── backend/
│   ├── package.json
│   ├── server.js
│   ├── database.js
│   └── hrms.db (created automatically)
├── frontend/
│   ├── package.json
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── index.js
│       ├── App.js
│       ├── App.css
│       ├── index.css
│       └── components/
│           ├── Login.js
│           ├── Login.css
│           ├── Dashboard.js
│           ├── Dashboard.css
│           ├── EmployeeManagement.js
│           ├── EmployeeManagement.css
│           ├── DepartmentManagement.js
│           ├── PositionManagement.js
│           ├── Report.js
│           └── Report.css
└── README.md
```

## API Endpoints

### Authentication
- POST `/api/login` - User login
- POST `/api/logout` - User logout
- GET `/api/check-auth` - Check authentication status

### Departments
- GET `/api/departments` - Get all departments
- POST `/api/departments` - Create department
- PUT `/api/departments/:id` - Update department
- DELETE `/api/departments/:id` - Delete department

### Positions
- GET `/api/positions` - Get all positions
- POST `/api/positions` - Create position
- PUT `/api/positions/:id` - Update position
- DELETE `/api/positions/:id` - Delete position

### Employees
- GET `/api/employees` - Get all employees
- GET `/api/employees?search=query` - Search employees
- GET `/api/employees/:id` - Get employee by ID
- POST `/api/employees` - Create employee
- PUT `/api/employees/:id` - Update employee
- DELETE `/api/employees/:id` - Delete employee

### Reports
- GET `/api/reports/employees-on-leave` - Get employees on leave by department

### Users
- GET `/api/users` - Get all users
- POST `/api/users` - Create user

## Default Data

The system automatically creates sample data on first run:
- 5 Departments (Human Resources, Finance, IT, Operations, Sales)
- 5 Positions (Manager, Assistant, Developer, Accountant, Sales Representative)
- 1 Admin User (username: admin, password: admin123)
- 1 Sample Employee linked to the admin user

## Notes

- The database (SQLite) is created automatically in the backend directory
- Session cookies are used for authentication
- The system uses CORS to allow frontend-backend communication
- All data is stored locally in the SQLite database

## Troubleshooting

### Backend won't start
- Ensure Node.js is installed
- Check that port 5000 is not in use
- Verify all dependencies are installed

### Frontend won't start
- Ensure Node.js is installed
- Check that port 3000 is not in use
- Verify all dependencies are installed

### Can't login
- Verify backend is running on port 5000
- Check browser console for errors
- Use default credentials: admin / admin123

## Developer Information

- **Company:** DAB Enterprise LTD
- **Location:** Kigali City, Rwanda
- **Project:** HRMS (Human Resource Management System)
- **Year:** 2026

## License

This project was developed for educational and practical examination purposes.
