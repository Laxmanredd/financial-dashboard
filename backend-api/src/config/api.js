/**
 * API Configuration Settings
 */

module.exports = {
  API_VERSION: 'v1',
  API_NAME: 'Finance Manager API',
  
  // CORS settings
  CORS_ORIGINS: ['http://localhost:3000', 'http://localhost:5173'],
  
  // Pagination defaults
  PAGINATION: {
    DEFAULT_PAGE: 1,
    DEFAULT_LIMIT: 25,
    MAX_LIMIT: 100
  },
  
  // Date formats
  DATE_FORMATS: {
    DISPLAY: 'DD/MM/YYYY',
    API: 'YYYY-MM-DD'
  },
  
  // Default categories
  DEFAULT_CATEGORIES: [
    'Salary',
    'Food',
    'Transport',
    'Entertainment',
    'Shopping',
    'Bills',
    'Healthcare',
    'Education',
    'Investment',
    'Other'
  ],
  
  // Entry types
  ENTRY_TYPES: ['Income', 'Expense', 'Transfer-In', 'Transfer-Out'],
  
  // User roles
  USER_ROLES: ['Viewer', 'Analyst', 'Admin']
};