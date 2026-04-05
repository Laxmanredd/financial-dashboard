/**
 * Financial Records Routes
 * Different endpoint naming structure
 */

const express = require('express');
const router = express.Router();
const financeCtrl = require('../controllers/FinanceController');
const { requirePermission } = require('../middleware/accessControl');
const { validateEntry } = require('../middleware/validation');

// GET /api/v1/records - Get all records
router.get('/', financeCtrl.fetchAllRecords);

// GET /api/v1/records/summary - Get dashboard metrics
router.get('/summary', financeCtrl.fetchDashboardMetrics);

// GET /api/v1/records/categories - Get category breakdown
router.get('/categories', financeCtrl.fetchCategoryBreakdown);

// GET /api/v1/records/trends - Get monthly trends
router.get('/trends', financeCtrl.fetchMonthlyTrends);

// GET /api/v1/records/:id - Get single record
router.get('/:id', financeCtrl.fetchSingleRecord);

// POST /api/v1/records - Create new record
router.post('/', validateEntry, financeCtrl.createNewRecord);

// PUT /api/v1/records/:id - Update record
router.put('/:id', financeCtrl.updateExistingRecord);

// DELETE /api/v1/records/:id - Delete record
router.delete('/:id', financeCtrl.removeRecord);

module.exports = router;