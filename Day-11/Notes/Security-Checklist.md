
# Day 11 – Security Checklist

## Authentication Security

- [x] Passwords are hashed using bcrypt.
- [x] Passwords are never stored as plain text.
- [x] Login validates username and password.
- [x] Incorrect credentials return 401 Unauthorized.
- [x] JWT tokens are generated after successful login.
- [x] JWT tokens have a 15-minute expiry.

## Authorization Security

- [x] Protected routes require a Bearer token.
- [x] JWT tokens are verified before granting access.
- [x] User and admin roles are separated.
- [x] Normal users cannot access admin-only routes.
- [x] Unauthorized access returns 401.
- [x] Insufficient permissions return 403.

## Secret Management

- [x] JWT secret is stored in the .env file.
- [x] .env is included in .gitignore.
- [x] node_modules is included in .gitignore.
- [x] A random secret is generated locally.

## Testing

- [x] Health endpoint tested.
- [x] Successful user login tested.
- [x] Successful admin login tested.
- [x] Missing token test passed.
- [x] Invalid password test passed.
- [x] Invalid JWT token test passed.
- [x] User access to admin endpoint tested.
- [x] Admin access to admin endpoint tested.

## Limitations and Future Improvements

- Demo users are stored in memory.
- A production database should be used.
- HTTPS should be enabled in deployment.
- Rate limiting should be added to login.
- Production applications should use secure token storage.
- Refresh token and session revocation mechanisms
  should be implemented where required.
- CORS should be restricted to trusted origins.

## Conclusion

The learning project demonstrates password hashing,
JWT-based authentication, protected routes, and
role-based authorization.
