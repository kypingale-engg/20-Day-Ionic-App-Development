# Day 12 - API Documentation and Testing

## Overview

Day 12 focuses on API documentation, request and response validation, pagination, error handling, and automated API testing using Node.js and Express.js.

## Technologies Used

- Node.js
- Express.js
- Swagger / OpenAPI
- Jest
- Supertest
- JWT Authentication

## Features Implemented

- REST API documentation using Swagger UI.
- User login with JWT authentication.
- Protected profile and admin routes.
- Request validation for missing and invalid inputs.
- User pagination using page and limit parameters.
- Error handling for unauthorized requests and unknown routes.
- Automated API testing using Jest and Supertest.

## API Documentation

Start the application and open:

`http://localhost:3000/api-docs`

Swagger UI provides interactive documentation for viewing and testing API endpoints.

## Installation and Execution

### 1. Navigate to the project folder

```bash
cd Day-12/Code/auth-api
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a local `.env` file with your own JWT secret:

```env
PORT=3000
JWT_SECRET=your_own_generated_secret
JWT_EXPIRES_IN=15m
```

### 4. Start the server

```bash
npm start
```

### 5. Run automated tests

```bash
npm test
```

## Pagination Example

```http
GET /api/users?page=1&limit=10
```

- `page` specifies the page number.
- `limit` specifies the number of records per page.

## Automated Testing Results

All 11 automated test cases passed successfully.

- Test Suites: 1 passed
- Tests: 11 passed
- Failed Tests: 0

## Project Structure

```text
Day-12/
├── Code/
│   └── auth-api/
│       ├── tests/
│       │   └── auth.test.js
│       ├── auth.js
│       ├── authMiddleware.js
│       ├── users.js
│       ├── server.js
│       ├── package