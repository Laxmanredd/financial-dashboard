/**
 * Authentication Routes
 * User account management endpoints
 */

const express = require('express');
const router = express.Router();
const accountCtrl = require('../controllers/AccountController');
const { validateUser } = require('../middleware/validation');

// GET /api/v1/auth/users - Get all users
router.get('/users', accountCtrl.fetchAllAccounts);

// GET /api/v1/auth/users/role/:role - Get users by role
router.get('/users/role/:role', accountCtrl.fetchByRole);

// GET /api/v1/auth/users/:id - Get single user
router.get('/users/:id', accountCtrl.fetchSingleAccount);

// POST /api/v1/auth/users - Create new user
router.post('/users', validateUser, accountCtrl.createNewAccount);

// PATCH /api/v1/auth/users/:id/role - Update user role
router.patch('/users/:id/role', accountCtrl.updateRole);

// PATCH /api/v1/auth/users/:id/status - Update user status
router.patch('/users/:id/status', accountCtrl.updateStatus);

module.exports = router;