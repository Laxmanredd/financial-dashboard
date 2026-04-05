/**
 * Access Control Middleware
 * Role-based permission enforcement
 */

const UserAccount = require('../models/UserAccount');

// Middleware to check permission
const requirePermission = (action) => {
  return (req, res, next) => {
    // For demo purposes, we use a header to simulate user role
    const userRole = req.headers['x-user-role'] || 'Viewer';
    
    const permissions = UserAccount.PERMISSIONS[userRole] || [];
    
    if (!permissions.includes(action)) {
      return res.status(403).json({
        success: false,
        error: `Permission denied. Role '${userRole}' cannot perform '${action}' action.`
      });
    }
    
    next();
  };
};

// Middleware to check minimum role level
const requireMinRole = (minRole) => {
  const roleHierarchy = {
    'Viewer': 1,
    'Analyst': 2,
    'Admin': 3
  };
  
  return (req, res, next) => {
    const userRole = req.headers['x-user-role'] || 'Viewer';
    const userLevel = roleHierarchy[userRole] || 0;
    const requiredLevel = roleHierarchy[minRole] || 0;
    
    if (userLevel < requiredLevel) {
      return res.status(403).json({
        success: false,
        error: `Access denied. Minimum required role: ${minRole}`
      });
    }
    
    next();
  };
};

module.exports = {
  requirePermission,
  requireMinRole
};