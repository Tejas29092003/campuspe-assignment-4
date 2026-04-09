# 🚀 MERN + MySQL Authentication & Task Manager

---

## 📌 Overview

This project is a full-stack web application that combines user authentication and task management in a clean and responsive interface.

### 🛠️ Tech Stack

* **Frontend:** React.js (Vite) + Tailwind CSS
* **Backend:** Node.js + Express.js
* **Database:** MySQL

---

## ✨ Key Features

* User authentication (Register, Login, Forgot & Reset Password)
* Profile management (update user details)
* Task management system (Create, Read, Update, Delete)
* Search functionality for tasks
* Pagination for better data handling
* Theme toggle (light / dark mode)
* Export tasks as CSV file

---

## 🗄️ Database Setup (MySQL)

### Step 1: Open MySQL Workbench

### Step 2: Execute the following SQL script

```sql
CREATE DATABASE mern_auth_db;
USE mern_auth_db;

CREATE TABLE users (
 id INT AUTO_INCREMENT PRIMARY KEY,
 name VARCHAR(100) NOT NULL,
 email VARCHAR(100) NOT NULL UNIQUE,
 phone VARCHAR(20),
 password VARCHAR(255) NOT NULL,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE items (
 id INT AUTO_INCREMENT PRIMARY KEY,
 user_id INT,
 title VARCHAR(255) NOT NULL,
 description TEXT,
 status ENUM('active','pending','completed') DEFAULT 'active',
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX idx_user_id ON items(user_id);
CREATE INDEX idx_email ON users(email);
CREATE INDEX idx_status ON items(status);
```

---

## ⚙️ Backend Setup

### Step 1: Navigate to backend directory

```bash
cd backend
```

### Step 2: Install dependencies

```bash
npm install
```

### Step 3: Create `.env` file

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=mern_auth_db
JWT_SECRET=your_secret_key
```

### Step 4: Start backend server

```bash
npm start
```

Backend runs on:

```
http://localhost:5000
```

---

## 🎨 Frontend Setup

### Step 1: Navigate to frontend directory

```bash
cd frontend
```

### Step 2: Install dependencies

```bash
npm install
```

### Step 3: Start development server

```bash
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

## ▶️ Running the Application

1. Start MySQL server
2. Run backend server
3. Run frontend application
4. Open in browser:

```
http://localhost:5173
```

---

## 🔗 API Endpoints

### 🔐 Authentication Routes

| Method | Endpoint                  | Description        |
| ------ | ------------------------- | ------------------ |
| POST   | /api/auth/register        | Create new account |
| POST   | /api/auth/login           | Authenticate user  |
| POST   | /api/auth/forgot-password | Send reset link    |
| POST   | /api/auth/reset-password  | Update password    |

---

### 📋 Task Routes

| Method | Endpoint       | Description          |
| ------ | -------------- | -------------------- |
| GET    | /api/items     | Retrieve all tasks   |
| POST   | /api/items     | Create a new task    |
| PUT    | /api/items/:id | Update existing task |
| DELETE | /api/items/:id | Delete a task        |

---

## 📱 Responsive Design

This application works smoothly across:

* Desktop
* Tablet
* Mobile

---

## 📸 Application Screenshots

### 🔐 Login Page

![Login](./screenshots/login.png)

### 📝 Register Page

![Register](./screenshots/register.png)

### 📊 Dashboard

![Dashboard](./screenshots/dashboard.png)

---

## 🔒 Security Measures

* Password hashing using bcrypt
* JWT-based authentication
* Protected routes
* Secure environment variable handling
* SQL injection prevention using prepared statements

---

## 📦 Technologies Used

* React.js
* Node.js
* Express.js
* MySQL (mysql2)
* Tailwind CSS
* Axios
* JSON Web Token (JWT)
* bcrypt

---

## 🏁 Summary

This project demonstrates a complete full-stack implementation including:

* Secure authentication system
* Task management with MySQL
* Responsive UI with Tailwind CSS
* Clean and maintainable architecture

---

## 👨‍💻 Author

**TEJAS A**
