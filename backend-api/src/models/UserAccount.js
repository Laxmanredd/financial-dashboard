/**
 * User Account Model
 * Role-based access control implementation
 */

const { v4: uuidv4 } = require('uuid');

class UserAccount {
  constructor(data) {
    this.userId = data.userId || uuidv4();
    this.username = data.username || '';
    this.email = data.email || '';
    this.passwordHash = data.passwordHash || '';
    this.accountRole = data.accountRole || 'Viewer';
    this.accountStatus = data.accountStatus || 'Active';
    this.lastLoginAt = data.lastLoginAt || null;
    this.createdAt = data.createdAt || new Date().toISOString();
    this.updatedAt = new Date().toISOString();
  }

  static get ROLES() {
    return {
      VIEWER: 'Viewer',
      ANALYST: 'Analyst',
      ADMIN: 'Admin'
    };
  }

  static get STATUS() {
    return {
      ACTIVE: 'Active',
      INACTIVE: 'Inactive',
      SUSPENDED: 'Suspended'
    };
  }

  static get PERMISSIONS() {
    return {
      Viewer: ['read'],
      Analyst: ['read', 'insights'],
      Admin: ['read', 'create', 'update', 'delete', 'manage']
    };
  }

  hasPermission(action) {
    const permissions = UserAccount.PERMISSIONS[this.accountRole] || [];
    return permissions.includes(action);
  }

  toJSON() {
    return {
      userId: this.userId,
      username: this.username,
      email: this.email,
      accountRole: this.accountRole,
      accountStatus: this.accountStatus,
      lastLoginAt: this.lastLoginAt,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt
    };
  }
}

module.exports = UserAccount;