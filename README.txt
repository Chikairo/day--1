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