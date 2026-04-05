/**
 * User Account Service
 * Handles user management operations
 */

const UserAccount = require('../models/UserAccount');

class AccountService {
  constructor() {
    this.users = this.initializeDefaultUsers();
  }

  initializeDefaultUsers() {
    return [
      new UserAccount({
        userId: 'user-001',
        username: 'admin',
        email: 'admin@finance.com',
        accountRole: 'Admin',
        accountStatus: 'Active'
      }),
      new UserAccount({
        userId: 'user-002',
        username: 'analyst',
        email: 'analyst@finance.com',
        accountRole: 'Analyst',
        accountStatus: 'Active'
      }),
      new UserAccount({
        userId: 'user-003',
        username: 'viewer',
        email: 'viewer@finance.com',
        accountRole: 'Viewer',
        accountStatus: 'Active'
      })
    ];
  }

  // Create new user account
  createAccount(accountData) {
    const newAccount = new UserAccount(accountData);
    this.users.push(newAccount);
    return newAccount.toJSON();
  }

  // Get all accounts
  getAllAccounts() {
    return this.users.map(u => u.toJSON());
  }

  // Get account by ID
  getAccountById(userId) {
    const account = this.users.find(u => u.userId === userId);
    return account ? account.toJSON() : null;
  }

  // Update account role
  updateAccountRole(userId, newRole) {
    const account = this.users.find(u => u.userId === userId);
    if (!account) return null;
    
    account.accountRole = newRole;
    account.updatedAt = new Date().toISOString();
    return account.toJSON();
  }

  // Update account status
  updateAccountStatus(userId, newStatus) {
    const account = this.users.find(u => u.userId === userId);
    if (!account) return null;
    
    account.accountStatus = newStatus;
    account.updatedAt = new Date().toISOString();
    return account.toJSON();
  }

  // Get accounts by role
  getAccountsByRole(role) {
    return this.users
      .filter(u => u.accountRole === role)
      .map(u => u.toJSON());
  }

  // Check permission
  checkPermission(userId, action) {
    const account = this.users.find(u => u.userId === userId);
    if (!account) return false;
    return account.hasPermission(action);
  }
}

module.exports = new AccountService();