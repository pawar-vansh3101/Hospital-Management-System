# 🏥 Hospital Management System

A modern Full Stack Hospital Management System built using **React**, **Material UI**, **Node.js**, **Express.js**, and **MySQL**. The application allows users to manage doctors, book appointments, and monitor hospital activities through a clean dashboard.

---

# 🚀 Features

### Authentication

* User Registration
* User Login
* Secure authentication
* Logout functionality

### Dashboard

* Hospital statistics
* Doctors count
* Appointment count
* Recent appointments
* Quick action cards

### Doctors

* View all doctors
* Search doctors by:

  * Name
  * Specialization
* Doctor profile cards
* Book appointment directly

### Appointments

* Book appointments
* View appointment history
* Search appointments
* Doctor name mapping
* Appointment status

### UI

* Responsive Design
* Material UI Components
* Modern Dashboard
* Beautiful Cards
* Smooth Animations (Framer Motion)

---

# 🛠 Tech Stack

## Frontend

* React
* React Router DOM
* Material UI (MUI)
* Framer Motion
* Axios

## Backend

* Node.js
* Express.js
* MySQL
* JWT Authentication
* bcrypt

---

# 📁 Project Structure

```
Hospital-Management-System
│
├── client
│   ├── src
│   │   ├── assets
│   │   ├── components
│   │   ├── pages
│   │   ├── services
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── theme.js
│   │
│   └── package.json
│
├── server
│   ├── routes
│   ├── controllers
│   ├── middleware
│   ├── database
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

# ⚙ Installation

## Clone Repository

```bash
git clone https://github.com/yourusername/hospital-management-system.git
```

---

## Frontend

```bash
cd client
npm install
npm run dev
```

Runs on:

```
http://localhost:5173
```

---

## Backend

```bash
cd server
npm install
npm start
```

Runs on:

```
http://localhost:5000
```

---

# 📦 Required Packages

### Frontend

```bash
npm install
react-router-dom
axios
@mui/material
@mui/icons-material
@emotion/react
@emotion/styled
framer-motion
react-countup
```

### Backend

```bash
npm install
express
mysql2
cors
dotenv
jsonwebtoken
bcrypt
helmet
express-rate-limit
```
### YOU HAVE SETUP .ENV FILE
### ADD YOUR DEATIALS
PORT=5000

DB_SERVER=DESKTOP-XXXXXXX
DB_PORT=51412
DB_NAME=XXXXXX

DB_USER=XXXXXXX
DB_PASSWORD=XXXXXX

JWT_SECRET=XXXXXXX 

### ASLO DATABASE 

### LIKE THIS
# 🗄 Database Setup (Microsoft SQL Server)

## Create Database

```sql
CREATE DATABASE HospitalManagementSystem;
GO

USE HospitalManagementSystem;
GO
```

---

## Create Users Table

```sql
CREATE TABLE Users (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    Name NVARCHAR(100) NOT NULL,
    Email NVARCHAR(100) UNIQUE NOT NULL,
    Password NVARCHAR(255) NOT NULL,
    CreatedAt DATETIME DEFAULT GETDATE()
);
```

---

## Create Doctors Table

```sql
CREATE TABLE Doctors (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    Name NVARCHAR(100) NOT NULL,
    Specialization NVARCHAR(100) NOT NULL,
    Fee DECIMAL(10,2) NOT NULL
);
```

---

## Create Appointments Table

```sql
CREATE TABLE Appointments (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    PatientName NVARCHAR(100) NOT NULL,
    DoctorId INT NOT NULL,
    AppointmentDate DATE NOT NULL,
    AppointmentTime TIME NOT NULL,
    Status NVARCHAR(50) DEFAULT 'Confirmed',

    CONSTRAINT FK_Doctor
    FOREIGN KEY (DoctorId)
    REFERENCES Doctors(Id)
);
```

---

# 📥 Sample Doctors Data

```sql
INSERT INTO Doctors (Name, Specialization, Fee)
VALUES
('Dr. Sharma', 'Cardiologist', 1000),
('Dr. Mehta', 'Dermatologist', 800),
('Dr. Rao', 'Neurologist', 1200);
```

---

# 👤 Sample User

> **Note:** Passwords stored in the database should be **bcrypt hashed**. The example below is only for structure.

```sql
INSERT INTO Users (Name, Email, Password)
VALUES
(
'Admin',
'admin@hospital.com',
'$2b$10$exampleHashedPasswordGeneratedUsingBcrypt'
);
```

---

# 📅 Sample Appointments

```sql
INSERT INTO Appointments
(PatientName, DoctorId, AppointmentDate, AppointmentTime)
VALUES
('Rahul Sharma', 1, '2026-07-05', '10:00'),
('Priya Singh', 2, '2026-07-06', '11:30'),
('Amit Kumar', 3, '2026-07-07', '15:00');
```

---

# 📊 Database Schema

```text
Users
------
Id (PK)
Name
Email
Password
CreatedAt

Doctors
--------
Id (PK)
Name
Specialization
Fee

Appointments
------------
Id (PK)
PatientName
DoctorId (FK → Doctors.Id)
AppointmentDate
AppointmentTime
Status
```





















---

# 🔐 Security Features

* Password hashing using bcrypt
* JWT Authentication
* Protected API routes
* Helmet Security Headers
* CORS Protection
* Environment Variables
* HTTPS support after deployment
* SQL Injection prevention using parameterized queries

---

# 📊 Modules

* Login
* Register
* Dashboard
* Doctors
* Book Appointment
* Appointments

---

# 🌐 API Endpoints

## Authentication

```
POST /register
POST /login
```

## Doctors

```
GET /doctors
POST /doctors
PUT /doctors/:id
DELETE /doctors/:id
```

## Appointments

```
GET /appointments
POST /appointments
PUT /appointments/:id
DELETE /appointments/:id
```

---

# 🎨 UI Highlights

* Responsive Dashboard
* Glassmorphism Login Page
* Animated Cards
* Sidebar Navigation
* Modern Statistics
* Material UI Theme
* Search Functionality
* Mobile Friendly

---

# 🔮 Future Improvements

* Patient Management
* Doctor Dashboard
* Admin Dashboard
* Online Payments
* Medical Records
* Email Notifications
* SMS Notifications
* Video Consultation
* Appointment Calendar
* Dark Mode
* Reports & Analytics

---

# 📸 Screenshots

* Login Page
* Register Page
* Dashboard
* Doctors
* Book Appointment
* Appointments

(Add screenshots here.)

---

# 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push the branch
5. Open a Pull Request

---

# 📄 License

This project is licensed under the MIT License.

---

# 👨‍💻 Author

**Vansh**

Hospital Management System Project

Built with ❤️ using React, Material UI, Node.js, Express.js, and MySQL. 


