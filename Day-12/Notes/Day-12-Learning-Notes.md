# Day 12 - Learning Notes
## API Documentation and Testing

### 1. REST API
A REST API allows different applications to communicate with each other over HTTP.

Common HTTP methods:
- GET – Retrieve data.
- POST – Create or submit data.
- PUT – Update existing data.
- DELETE – Remove data.

### 2. Request and Response
- **Request:** Data sent by the client to the server.
- **Response:** Data returned by the server.
- An API response contains a status code and response data, usually in JSON format.

### 3. HTTP Status Codes

| Status Code | Meaning |
|---|---|
| 200 | OK – Request successful |
| 400 | Bad Request – Invalid input |
| 401 | Unauthorized – Authentication required or invalid |
| 403 | Forbidden – Access not allowed |
| 404 | Not Found – Resource does not exist |
| 500 | Internal Server Error |

### 4. Swagger and OpenAPI
- OpenAPI is a standard used to describe REST APIs.
- Swagger UI provides an interactive interface to view and test API endpoints.
- It displays endpoint URLs, HTTP methods, request parameters, and responses.

In this project, Swagger documentation is available at:

`http://localhost:3000/api-docs`

### 5. Request Validation
Request validation checks whether the client has provided the required and valid information.

Examples from this project:
- Missing username returns a 400 response.
- Missing password returns a 400 response.
- Invalid login credentials return a 401 response.
- Invalid pagination parameters return a 400 response.

### 6. Pagination
Pagination divides a large amount of data into smaller pages.

Two important parameters:
- `page` – Specifies the page number.
- `limit` – Specifies the number of records per page.

Example:

`GET /api/users?page=1&limit=10`

Pagination helps manage and retrieve data efficiently.

### 7. JWT Authentication
JWT stands for JSON Web Token.

It is used to authenticate users and protect API endpoints.

- The user logs in using valid credentials.
- The server generates a JWT token.
- The client sends the token when accessing protected routes.
- The server verifies the token before allowing access.

### 8. Automated API Testing

**Jest:** A JavaScript testing framework used to write and execute automated tests.

**Supertest:** A library used to test HTTP endpoints of an Express application.

The following test cases were implemented:

1. Health endpoint returns status 200.
2. Successful user login.
3. Login rejects missing username.
4. Login rejects missing password.
5. Login rejects invalid username.
6. Login rejects invalid password.
7. Profile endpoint rejects a missing token.
8. Profile endpoint rejects an invalid token.
9. Unknown route returns 404.
10. User pagination returns the expected response.
11. Invalid