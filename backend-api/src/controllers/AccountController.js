/**
 * User Account Controller
 * Handles user management HTTP requests
 */

const accountService = require('../services/AccountService');
const { validationResult } = require('express-validator');

class AccountController {
  // Get all accounts
  async fetchAllAccounts(req, res) {
    try {
      const accounts = accountService.getAllAccounts();
      res.json({ success: true, count: accounts.length, data: accounts });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  // Get single account
  async fetchSingleAccount(req, res) {
    try {
      const account = accountService.getAccountById(req.params.id);
      if (!account) {
        return res.status(404).json({ success: false, error: 'Account not found' });
      }
      res.json({ success: true, data: account });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  // Create new account
  async createNewAccount(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, errors: errors.array() });
      }

      const newAccount = accountService.createAccount(req.body);
      res.status(201).json({ success: true, data: newAccount });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  // Update account role
  async updateRole(req, res) {
    try {
      const { role } = req.body;
      const updated = accountService.updateAccountRole(req.params.id, role);
      if (!updated) {
        return res.status(404).json({ success: false, error: 'Account not found' });
      }
      res.json({ success: true, data: updated });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  // Update account status
  async updateStatus(req, res) {
    try {
      const { status } = req.body;
      const updated = accountService.updateAccountStatus(req.params.id, status);
      if (!updated) {
        return res.status(404).json({ success: false, error: 'Account not found' });
      }
      res.json({ success: true, data: updated });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  // Get accounts by role
  async fetchByRole(req, res) {
    try {
      const accounts = accountService.getAccountsByRole(req.params.role);
      res.json({ success: true, count: accounts.length, data: accounts });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }
}

module.exports = new AccountController();