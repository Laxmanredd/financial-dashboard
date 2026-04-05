/**
 * Financial Record Model
 * Different structure and naming from typical CRUD
 */

const { v4: uuidv4 } = require('uuid');

class FinancialEntry {
  constructor(data) {
    this.entryId = data.entryId || uuidv4();
    this.transactionDate = data.transactionDate || new Date().toISOString().split('T')[0];
    this.transactionTime = data.transactionTime || null;
    this.amount = parseFloat(data.amount) || 0;
    this.entryType = data.entryType || 'Expense'; // Income, Expense, Transfer
    this.categoryName = data.categoryName || 'Uncategorized';
    this.subcategoryName = data.subcategoryName || '';
    this.walletAccount = data.walletAccount || 'Cash';
    this.description = data.description || '';
    this.labels = data.labels || [];
    this.createdAt = data.createdAt || new Date().toISOString();
    this.updatedAt = new Date().toISOString();
  }

  static get ENTRY_TYPES() {
    return {
      INCOME: 'Income',
      EXPENSE: 'Expense',
      TRANSFER_IN: 'Transfer-In',
      TRANSFER_OUT: 'Transfer-Out'
    };
  }

  toJSON() {
    return {
      entryId: this.entryId,
      transactionDate: this.transactionDate,
      transactionTime: this.transactionTime,
      amount: this.amount,
      entryType: this.entryType,
      categoryName: this.categoryName,
      subcategoryName: this.subcategoryName,
      walletAccount: this.walletAccount,
      description: this.description,
      labels: this.labels,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt
    };
  }
}

module.exports = FinancialEntry;