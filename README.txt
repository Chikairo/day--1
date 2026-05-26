# Notes API (IEEE x GitHub Codeathon Day 1)

## Description
A simple RESTful Notes API built with Node.js and Express.js for the IEEE x GitHub Campus Experts Codeathon.

## Features
- Create notes
- Read all notes
- Read single note
- Update notes
- Delete notes
- Pagination support
- Request logging middleware

## Tech Stack
- Node.js
- Express.js
- Postman

## Setup Instructions
Clone the repository:
```bash
npm install
npm run dev

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /day-1 | Get all notes |
| GET | /day-1/:id | Get single note |
| POST | /day-1 | Create note |
| PUT | /day-1/:id | Update note |
| DELETE | /day-1/:id | Delete note |

## Status Codes
- 200 OK
- 201 Created
- 400 Bad Request
- 404 Not Found
- 500 Internal Server Error

---

# Notes API (IEEE x GitHub Codeathon Day 2)

## Description
Upgraded Notes API with PostgreSQL integration, authentication, and secure user-based data isolation.

This version transforms the project from a simple CRUD API into a production-style backend system with persistent storage and authentication.

---

## New Features (Day 2)

### 🗄️ Database Integration
- Replaced in-memory storage with PostgreSQL
- Persistent data storage using relational tables
- Structured schema with users and notes relationships

### 👤 User Authentication
- User registration with password hashing
- Secure login system
- JWT-based authentication

### 🔐 Security
- Password hashing using bcrypt
- Protected routes using JWT middleware
- Token-based request validation

### 🔒 Resource Ownership
- Each user can only access their own notes
- Secure CRUD operations with user isolation

---

## Tech Stack (Updated)

- Node.js
- Express.js
- PostgreSQL
- bcrypt
- JSON Web Token (JWT)
- pg (node-postgres)
- Postman

---

## Database Schema

### Users Table
- id (Primary Key)
- email (Unique)
- password (Hashed)
- created_at

### Notes Table
- id (Primary Key)
- title
- body
- user_id (Foreign Key → users.id)
- created_at

---

## Authentication Flow

1. User registers via `/register`
2. Password is hashed before storage
3. User logs in via `/login`
4. Server returns JWT token
5. Token is used to access protected routes

---

## Protected Routes

All notes endpoints require authentication:

- GET /day-1
- GET /day-1/:id
- POST /day-1
- PUT /day-1/:id
- DELETE /day-1/:id

Header required:
```txt
Authorization: Bearer <your_token>