/**
 * Finance Data Service
 * Business logic layer for financial operations
 * Different naming from typical service implementations
 */

const FinancialEntry = require('../models/FinancialEntry');

class FinanceDataService {
  constructor() {
    this.entries = [];
    this.loadInitialData();
  }

  loadInitialData() {
    // Seed some sample data
    this.entries = [
      new FinancialEntry({
        entryId: 'entry-001',
        transactionDate: '2024-01-15',
        amount: 5000,
        entryType: 'Income',
        categoryName: 'Salary',
        walletAccount: 'Bank Account'
      }),
      new FinancialEntry({
        entryId: 'entry-002',
        transactionDate: '2024-01-16',
        amount: 250,
        entryType: 'Expense',
        categoryName: 'Food',
        walletAccount: 'Credit Card'
      })
    ];
  }

  // Create new entry
  addEntry(entryData) {
    const newEntry = new FinancialEntry(entryData);
    this.entries.push(newEntry);
    return newEntry.toJSON();
  }

  // Get all entries with optional filtering
  getAllEntries(filters = {}) {
    let result = [...this.entries];

    if (filters.entryType) {
      result = result.filter(e => e.entryType === filters.entryType);
    }
    if (filters.categoryName) {
      result = result.filter(e => e.categoryName === filters.categoryName);
    }
    if (filters.startDate) {
      result = result.filter(e => e.transactionDate >= filters.startDate);
    }
    if (filters.endDate) {
      result = result.filter(e => e.transactionDate <= filters.endDate);
    }

    return result.map(e => e.toJSON());
  }

  // Get single entry by ID
  getEntryById(entryId) {
    const entry = this.entries.find(e => e.entryId === entryId);
    return entry ? entry.toJSON() : null;
  }

  // Update entry
  modifyEntry(entryId, updateData) {
    const index = this.entries.findIndex(e => e.entryId === entryId);
    if (index === -1) return null;

    const entry = this.entries[index];
    Object.assign(entry, updateData, { updatedAt: new Date().toISOString() });
    return entry.toJSON();
  }

  // Remove entry
  removeEntry(entryId) {
    const index = this.entries.findIndex(e => e.entryId === entryId);
    if (index === -1) return false;

    this.entries.splice(index, 1);
    return true;
  }

  // Dashboard summary calculations - different naming
  calculateDashboardMetrics() {
    const totalIncome = this.entries
      .filter(e => e.entryType === 'Income')
      .reduce((sum, e) => sum + e.amount, 0);

    const totalExpense = this.entries
      .filter(e => e.entryType === 'Expense')
      .reduce((sum, e) => sum + e.amount, 0);

    const categoryBreakdown = this.getCategoryTotals();

    return {
      totalIncome,
      totalExpense,
      netBalance: totalIncome - totalExpense,
      savingsRate: totalIncome > 0 ? ((totalIncome - totalExpense) / totalIncome * 100).toFixed(2) : 0,
      categoryBreakdown,
      entryCount: this.entries.length
    };
  }

  // Category-wise totals
  getCategoryTotals() {
    const breakdown = {};
    this.entries.forEach(entry => {
      if (!breakdown[entry.categoryName]) {
        breakdown[entry.categoryName] = { income: 0, expense: 0, total: 0 };
      }
      if (entry.entryType === 'Income') {
        breakdown[entry.categoryName].income += entry.amount;
      } else {
        breakdown[entry.categoryName].expense += entry.amount;
      }
      breakdown[entry.categoryName].total += entry.amount;
    });
    return breakdown;
  }

  // Monthly trends
  getMonthlyTrends() {
    const monthlyData = {};
    this.entries.forEach(entry => {
      const monthKey = entry.transactionDate.substring(0, 7); // YYYY-MM
      if (!monthlyData[monthKey]) {
        monthlyData[monthKey] = { income: 0, expense: 0 };
      }
      if (entry.entryType === 'Income') {
        monthlyData[monthKey].income += entry.amount;
      } else {
        monthlyData[monthKey].expense += entry.amount;
      }
    });
    return monthlyData;
  }
}

module.exports = new FinanceDataService();