
# Day 11 – Authentication and Authorization Flow

## 1. Authentication Flow

```mermaid
flowchart TD
    A[User enters username and password] --> B[POST /api/auth/login]
    B --> C[Find user in demo users]
    C --> D{User exists?}
    D -->|No| E[Return 401 Unauthorized]
    D -->|Yes| F[Compare password using bcrypt]
    F --> G{Password valid?}
    G -->|No| E
    G -->|Yes| H[Generate JWT token]
    H --> I[Return token and user role]
    I --> J[User requests protected endpoint]
    J --> K[Verify JWT token]
    K --> L{Token valid?}
    L -->|No| M[Return 401 Unauthorized]
    L -->|Yes| N[Allow authenticated access]
```

## 2. Authorization Flow

```mermaid
flowchart TD
    A[User requests admin endpoint] --> B[Verify JWT token]
    B --> C{Token valid?}
    C -->|No| D[Return 401 Unauthorized]
    C -->|Yes| E[Check user role]
    E --> F{Is role admin?}
    F -->|No| G[Return 403 Forbidden]
    F -->|Yes| H[Grant admin access]
```

## 3. API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/auth/login | User login |
| GET | /api/profile | Protected user profile |
| GET | /api/admin | Admin-only access |
| GET | /health | Server health check |

## 4. Key Concepts

- Authentication verifies user identity.
- Authorization checks user permissions.
- bcrypt hashes passwords.
- JWT provides signed authentication tokens.
- Token expiry is configured to 15 minutes.
- 401 means authentication failed.
- 403 means permission was denied.

## 5. Implementation Note

This is a learning project using in-memory demo users.
It does not use a production database or production-grade
session management.
