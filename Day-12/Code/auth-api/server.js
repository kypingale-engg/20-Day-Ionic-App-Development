
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const authRoutes = require('./auth');
const users = require('./users');

const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const {
  authenticateToken,
  authorizeRole
} = require('./authMiddleware');

const app = express();

// Check JWT configuration
if (
  !process.env.JWT_SECRET ||
  process.env.JWT_SECRET === 'replace_this_with_your_generated_secret'
) {
  throw new Error('Please configure a valid JWT_SECRET in .env');
}

app.use(cors());
app.use(express.json());

// Swagger configuration
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Day 12 Authentication API',
      version: '1.0.0',
      description: 'API documentation for authentication, authorization and pagination'
    },
    servers: [
      {
        url: 'http://localhost:3000'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      }
    }
  },
  apis: ['./server.js', './auth.js']
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

// Swagger UI
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

/**
 * @swagger
 * /health:
 *   get:
 *     summary: Check API health
 *     tags: [Health]
 *     responses:
 *       200:
 *         description: API is running successfully
 */
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Day 12 Authentication API is running!'
  });
});

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Login with username and password
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - password
 *             properties:
 *               username:
 *                 type: string
 *                 example: krushnai
 *               password:
 *                 type: string
 *                 example: user123
 *     responses:
 *       200:
 *         description: Login successful
 *       400:
 *         description: Username and password are required
 *       401:
 *         description: Invalid username or password
 */
app.use('/api/auth', authRoutes);

/**
 * @swagger
 * /api/profile:
 *   get:
 *     summary: Get protected user profile
 *     tags: [Profile]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Profile accessed successfully
 *       401:
 *         description: Missing or invalid token
 */
app.get('/api/profile', authenticateToken, (req, res) => {
  res.status(200).json({
    success: true,
    message: 'You accessed a protected route!',
    user: req.user
  });
});

/**
 * @swagger
 * /api/admin:
 *   get:
 *     summary: Access admin-only route
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Admin access granted
 *       401:
 *         description: Missing or invalid token
 *       403:
 *         description: Admin role required
 */
app.get(
  '/api/admin',
  authenticateToken,
  authorizeRole('admin'),
  (req, res) => {
    res.status(200).json({
      success: true,
      message: 'Welcome Admin! You have permission to access this route.'
    });
  }
);

/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Get users with pagination
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Number of users per page
 *     responses:
 *       200:
 *         description: Users retrieved successfully
 *       400:
 *         description: Invalid pagination parameters
 *       401:
 *         description: Missing or invalid token
 */
app.get('/api/users', authenticateToken, (req, res) => {
  const page = req.query.page === undefined ? 1 : Number(req.query.page);
  const limit = req.query.limit === undefined ? 10 : Number(req.query.limit);

  if (
    !Number.isInteger(page) ||
    !Number.isInteger(limit) ||
    page < 1 ||
    limit < 1 ||
    limit > 100
  ) {
    return res.status(400).json({
      success: false,
      message: 'Page must be positive and limit must be between 1 and 100'
    });
  }

  const startIndex = (page - 1) * limit;

  const paginatedUsers = users
    .slice(startIndex, startIndex + limit)
    .map((user) => ({
      id: user.id,
      username: user.username,
      role: user.role
    }));

  res.status(200).json({
    success: true,
    page,
    limit,
    totalUsers: users.length,
    totalPages: Math.ceil(users.length / limit),
    data: paginatedUsers
  });
});

// Handle unknown routes
/**
 * @swagger
 * /unknown-route-example:
 *   get:
 *     summary: Example of an unknown route
 *     tags: [Error Handling]
 *     responses:
 *       404:
 *         description: Resource not found
 */
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Resource not found'
  });
});

// Start server
const PORT = process.env.PORT || 3000;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Authentication API running at http://localhost:${PORT}`);
    console.log(`Swagger documentation: http://localhost:${PORT}/api-docs`);
  });
}

module.exports = app;
