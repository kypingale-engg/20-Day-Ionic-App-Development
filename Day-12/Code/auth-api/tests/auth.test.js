
const request = require('supertest');
const app = require('../server');

describe('Day 12 Authentication API Tests', () => {

  // Test 1: Health check
  test('GET /health should return 200', async () => {
    const response = await request(app).get('/health');

    expect(response.statusCode).toBe(200);
    expect(response.body.success).toBe(true);
  });

  // Test 2: Login with valid credentials
  test('POST /api/auth/login should login successfully', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .send({
        username: 'krushnai',
        password: 'user123'
      });

    expect(response.statusCode).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.token).toBeDefined();
    expect(response.body.user.username).toBe('krushnai');
  });

  // Test 3: Login with missing username
  test('POST /api/auth/login should reject missing username', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .send({
        password: 'user123'
      });

    expect(response.statusCode).toBe(400);
    expect(response.body.message).toBe(
      'Username and password are required'
    );
  });

  // Test 4: Login with missing password
  test('POST /api/auth/login should reject missing password', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .send({
        username: 'krushnai'
      });

    expect(response.statusCode).toBe(400);
    expect(response.body.message).toBe(
      'Username and password are required'
    );
  });

  // Test 5: Login with invalid username
  test('POST /api/auth/login should reject invalid username', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .send({
        username: 'wronguser',
        password: 'user123'
      });

    expect(response.statusCode).toBe(401);
    expect(response.body.message).toBe(
      'Invalid username or password'
    );
  });

  // Test 6: Login with invalid password
  test('POST /api/auth/login should reject invalid password', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .send({
        username: 'krushnai',
        password: 'wrongpassword'
      });

    expect(response.statusCode).toBe(401);
    expect(response.body.message).toBe(
      'Invalid username or password'
    );
  });

  // Test 7: Profile without token
  test('GET /api/profile should reject missing token', async () => {
    const response = await request(app).get('/api/profile');

    expect(response.statusCode).toBe(401);
    expect(response.body.message).toBe(
      'Access denied. Token is required.'
    );
  });

  // Test 8: Profile with invalid token
  test('GET /api/profile should reject invalid token', async () => {
    const response = await request(app)
      .get('/api/profile')
      .set('Authorization', 'Bearer invalid_token_123');

    expect(response.statusCode).toBe(401);
    expect(response.body.message).toBe(
      'Invalid or expired token.'
    );
  });

  // Test 9: Unknown route should return 404
  test('GET /unknown-route should return 404', async () => {
    const response = await request(app).get('/unknown-route');

    expect(response.statusCode).toBe(404);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe('Resource not found');
  });


  // Test 10: Get users with pagination
  test('GET /api/users should return paginated users', async () => {
    const jwt = require('jsonwebtoken');

    const token = jwt.sign(
      { sub: '1', role: 'user' },
      process.env.JWT_SECRET,
      { expiresIn: '5m' }
    );

    const response = await request(app)
      .get('/api/users?page=1&limit=1')
      .set('Authorization', `Bearer ${token}`);

    expect(response.statusCode).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.page).toBe(1);
    expect(response.body.limit).toBe(1);
    expect(response.body.totalUsers).toBe(2);
    expect(response.body.totalPages).toBe(2);
    expect(response.body.data).toHaveLength(1);
    expect(response.body.data[0].username).toBe('krushnai');
    expect(response.body.data[0]).not.toHaveProperty('passwordHash');
  });

  // Test 11: Reject invalid pagination parameters
  test('GET /api/users should reject invalid pagination parameters', async () => {
    const jwt = require('jsonwebtoken');

    const token = jwt.sign(
      { sub: '1', role: 'user' },
      process.env.JWT_SECRET,
      { expiresIn: '5m' }
    );

    const response = await request(app)
      .get('/api/users?page=0&limit=10')
      .set('Authorization', `Bearer ${token}`);

    expect(response.statusCode).toBe(400);
    expect(response.body.success).toBe(false);
  });


});
