/**
 * Financial Records Controller
 * Handles HTTP requests for financial operations
 */

const financeService = require('../services/FinanceDataService');
const { validationResult } = require('express-validator');

class FinanceController {
  // Get all records with filtering
  async fetchAllRecords(req, res) {
    try {
      const filters = {
        entryType: req.query.type,
        categoryName: req.query.category,
        startDate: req.query.startDate,
        endDate: req.query.endDate
      };

      const records = financeService.getAllEntries(filters);
      res.json({
        success: true,
        count: records.length,
        data: records
      });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  // Get single record
  async fetchSingleRecord(req, res) {
    try {
      const record = financeService.getEntryById(req.params.id);
      if (!record) {
        return res.status(404).json({ success: false, error: 'Record not found' });
      }
      res.json({ success: true, data: record });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  // Create new record
  async createNewRecord(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, errors: errors.array() });
      }

      const newRecord = financeService.addEntry(req.body);
      res.status(201).json({ success: true, data: newRecord });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  // Update record
  async updateExistingRecord(req, res) {
    try {
      const updatedRecord = financeService.modifyEntry(req.params.id, req.body);
      if (!updatedRecord) {
        return res.status(404).json({ success: false, error: 'Record not found' });
      }
      res.json({ success: true, data: updatedRecord });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  // Delete record
  async removeRecord(req, res) {
    try {
      const deleted = financeService.removeEntry(req.params.id);
      if (!deleted) {
        return res.status(404).json({ success: false, error: 'Record not found' });
      }
      res.json({ success: true, message: 'Record deleted successfully' });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  // Get dashboard summary
  async fetchDashboardMetrics(req, res) {
    try {
      const metrics = financeService.calculateDashboardMetrics();
      res.json({ success: true, data: metrics });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  // Get category breakdown
  async fetchCategoryBreakdown(req, res) {
    try {
      const breakdown = financeService.getCategoryTotals();
      res.json({ success: true, data: breakdown });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  // Get monthly trends
  async fetchMonthlyTrends(req, res) {
    try {
      const trends = financeService.getMonthlyTrends();
      res.json({ success: true, data: trends });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }
}

module.exports = new FinanceController();