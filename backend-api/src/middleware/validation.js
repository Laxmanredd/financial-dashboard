/**
 * Input Validation Middleware
 * Request validation using express-validator
 */

const { body, param, query } = require('express-validator');

// Validate financial entry
const validateEntry = [
  body('amount')
    .isNumeric()
    .withMessage('Amount must be a number')
    .custom(value => value >= 0)
    .withMessage('Amount cannot be negative'),
  body('entryType')
    .isIn(['Income', 'Expense', 'Transfer-In', 'Transfer-Out'])
    .withMessage('Invalid entry type'),
  body('categoryName')
    .isString()
    .trim()
    .notEmpty()
    .withMessage('Category name is required'),
  body('transactionDate')
    .optional()
    .isISO8601()
    .withMessage('Invalid date format (use YYYY-MM-DD)')
];

// Validate user account
const validateUser = [
  body('username')
    .isString()
    .trim()
    .isLength({ min: 3, max: 30 })
    .withMessage('Username must be 3-30 characters'),
  body('email')
    .isEmail()
    .withMessage('Valid email is required'),
  body('accountRole')
    .optional()
    .isIn(['Viewer', 'Analyst', 'Admin'])
    .withMessage('Invalid role')
];

// Validate ID parameter
const validateId = [
  param('id')
    .isString()
    .withMessage('ID must be a string')
];

// Query validation for filters
const validateFilters = [
  query('type')
    .optional()
    .isIn(['Income', 'Expense', 'Transfer-In', 'Transfer-Out']),
  query('category')
    .optional()
    .isString(),
  query('startDate')
    .optional()
    .isISO8601(),
  query('endDate')
    .optional()
    .isISO8601()
];

module.exports = {
  validateEntry,
  validateUser,
  validateId,
  validateFilters
};