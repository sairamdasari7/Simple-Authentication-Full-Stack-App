# Simple Auth App (React + Node.js + SQLite)

This project is a **minimal full-stack authentication system** designed for beginners.  
It demonstrates how to build a simple login/register system with **React (frontend)**, **Node.js + Express (backend)**, and **SQLite (database)**.

The focus is on **simplicity and understanding** rather than production-ready security.

---

## ⚙️ Backend (Node.js + Express + SQLite)

The backend provides REST API endpoints for authentication.  
It uses **Express** for HTTP requests and **SQLite** for persistent storage.

### Database (SQLite)
The database is a file (`database.sqlite`) that stores users.  
Table schema:

```sql
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL
);
```
### API Endpoints

    - POST /register → Register a new user
      Input: { "username": "john", "password": "1234" }
      Output: { "id": 1, "username": "john" }

    - POST /login → Authenticate a user
      Input: { "username": "john", "password": "1234" }
      Output: { "message": "Login successful", "user": { ... } }

    - GET /users → Get list of all registered users (for testing/demo only).

```bash
cd server
npm install
npm start
```
Runs at http://localhost:4000

## Frontend Setup

The frontend is built using Create React App, which means you can start the project with npm start.

It communicates with the backend using the native fetch API.

### Components

    - App.js → Manages navigation between pages (login, register, dashboard).

    - Login.js → Form to log into the system. Calls /login API.

    - Register.js → Form to register a new account. Calls /register API.

    - Dashboard.js → Welcome page shown after login with a Logout button.

### Flow

    1. Start at Login page.

    2. If user doesn’t have an account → go to Register page.

    3. Register → saved in DB → redirect to Login.

    4. Login → backend checks credentials → Dashboard.

    5. Logout → clears state → return to Login.
    
```bash
cd client
npm install
npm start
```
Runs at http://localhost:3000

## Routes
- POST /register
- POST /login
- GET /users
