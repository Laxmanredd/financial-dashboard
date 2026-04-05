/**
 * Application Configuration
 * Centralized settings for the Money Tracker Dashboard
 */

// Initial CSV data template
export const INITIAL_DATA_TEMPLATE = `Date,Time,Accounts,Category,Subcategory,Note,INR,Income/Expense`;

// Color scheme for charts
export const DASHBOARD_COLORS = {
  primary: ["#3b82f6", "#8b5cf6", "#ec4899", "#f59e0b", "#10b981"],
  incomeColor: "#10b981",
  expenseColor: "#ef4444",
  transferInColor: "#3b82f6",
  transferOutColor: "#f59e0b",
  gradientSet: {
    blue: "from-blue-600 to-blue-700",
    purple: "from-purple-600 to-purple-700",
    green: "from-green-600 to-green-700",
    red: "from-red-600 to-red-700",
  },
};

// Money flow types
export const MONEY_FLOW_TYPES = {
  INFLOW: "Income",
  OUTFLOW: "Expense",
  TRANSFER_IN: "Transfer-In",
  TRANSFER_OUT: "Transfer-Out",
};

// Date display formats
export const DATE_PATTERNS = {
  USER_DISPLAY: "DD/MM/YYYY",
  SYSTEM_FORMAT: "YYYY-MM-DD",
  TIME_STAMP: "HH:MM:SS",
};

// List display settings
export const LIST_SETTINGS = {
  DEFAULT_ROWS: 25,
  ROW_OPTIONS: [10, 25, 50, 100],
};

// Chart display settings
export const CHART_SETTINGS = {
  BASE_HEIGHT: 450,
  MAX_POINTS: 1000,
  ANIMATION_MS: 750,
};

// Month calendar
export const CALENDAR_MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export const SHORT_MONTH_LABELS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

// Weekday names
export const WEEKDAY_NAMES = [
  "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday",
];

// File import settings
export const IMPORT_SETTINGS = {
  ALLOWED_FORMATS: [".csv", ".xlsx", ".xls"],
  SIZE_LIMIT: 10 * 1024 * 1024, // 10MB
};

// Local storage identifiers
export const STORAGE_IDENTIFIERS = {
  MONEY_DATA: "money_tracker_data",
  USER_SETTINGS: "money_tracker_settings",
  LAST_IMPORT: "money_tracker_last_import",
};

// User feedback messages
export const ALERT_MESSAGES = {
  PARSE_ERROR: "Could not read the file data. Please check the file format.",
  FILE_TOO_BIG: "File is too large. Maximum size is 10MB.",
  INVALID_FORMAT: "Please upload a CSV or Excel file.",
  EMPTY_FILE: "No data found in the file. Please check the file format.",
  UNEXPECTED_ERROR: "Something went wrong. Please try again.",
};

export const CONFIRM_MESSAGES = {
  FILE_IMPORTED: "File imported successfully!",
  DATA_EXPORTED: "Data exported successfully!",
  CHART_SAVED: "Chart saved successfully!",
};

// ============================================================================
// FINANCIAL MATH CONSTANTS
// ============================================================================

// Time calculations
export const TIME_UNITS = {
  DAYS_PER_MONTH: 30.44,
  DAYS_PER_WEEK: 7,
  MONTHS_PER_YEAR: 12,
  MS_PER_DAY: 1000 * 60 * 60 * 24,
  DAYS_PER_YEAR: 365.25,
};

// Math helpers
export const MATH_CONSTANTS = {
  PERCENT_DIVISOR: 100,
  FLOAT_PRECISION: 1e-9,
};

// Tax calculation settings (India - FY 2024-25 onwards)
export const TAX_BRACKETS_FY_2024_25 = [
  { min: 0, max: 300000, rate: 0 },
  { min: 300000, max: 700000, rate: 0.05 },
  { min: 700000, max: 1000000, rate: 0.1 },
  { min: 1000000, max: 1200000, rate: 0.15 },
  { min: 1200000, max: 1500000, rate: 0.2 },
  { min: 1500000, max: Infinity, rate: 0.3 },
];

export const TAX_BRACKETS_FY_2025_26 = [
  { min: 0, max: 400000, rate: 0 },
  { min: 400000, max: 800000, rate: 0.05 },
  { min: 800000, max: 1200000, rate: 0.1 },
  { min: 1200000, max: 1600000, rate: 0.15 },
  { min: 1600000, max: 2000000, rate: 0.2 },
  { min: 2000000, max: 2400000, rate: 0.25 },
  { min: 2400000, max: Infinity, rate: 0.3 },
];

export const CURRENT_TAX_BRACKETS = TAX_BRACKETS_FY_2025_26;
export const CESS_PERCENTAGE = 0.04;
export const BASIC_DEDUCTION = 75000;
export const SECTION_80C_MAX = 150000;
export const PROFESSIONAL_TAX_ANNUAL = 2400;
export const FOOD_VOUCHER_DAILY = 50;
export const DAYS_IN_FINANCIAL_YEAR = 365;
export const HRA_METRO_CITY_PCT = 0.5;
export const HRA_NON_METRO_PCT = 0.4;
export const HRA_RENT_DEDUCTION_PCT = 0.1;

// Investment tracking
export const INVESTMENT_LABELS = new Set([
  "Investment Charges & Loss",
  "Investment Income",
  "Invest",
  "Grow Stocks",
]);

export const INVESTMENT_ACCOUNTS = new Set(["Grow Stocks", "Zerodha", "Upstox"]);

// Financial health scoring
export const HEALTH_METRICS = {
  SAVINGS_SCORE_MAX: 30,
  EMERGENCY_SCORE_MAX: 25,
  DEBT_SCORE_MAX: 20,
  RATIO_SCORE_MAX: 15,
  CONSISTENCY_SCORE_MAX: 10,
};

export const HEALTH_TARGETS = {
  IDEAL_SAVINGS_PCT: 20,
  EMERGENCY_MONTHS: 6,
  MINIMUM_EMERGENCY_MONTHS: 3,
  MAX_DEBT_RATIO: 36,
};

// Recurring transaction detection
export const RECURRING_THRESHOLDS = {
  MIN_HITS: 2,
  VARIANCE_PCT: 0.2,
  MIN_AMOUNT_INR: 10,
};

export const RECURRING_FREQUENCIES = {
  weekly: { min: 6, max: 8 },
  biWeekly: { min: 13, max: 16 },
  monthly: { min: 27, max: 33 },
  biMonthly: { min: 60, max: 70 },
  quarterly: { min: 85, max: 95 },
  semiAnnually: { min: 175, max: 185 },
  annually: { min: 360, max: 370 },
};

// Anomaly detection
export const ANOMALY_THRESHOLDS = {
  DEFAULT_STD_DEV: 2,
  HIGH_SEVERITY: 3,
  MEDIUM_SEVERITY: 2,
};

// Budget alerts
export const BUDGET_LEVELS = {
  WARNING_PCT: 0.75,
  CRITICAL_PCT: 0.9,
  EXCEEDED_PCT: 1,
  SUGGESTED_BUFFER: 0.1,
};

// Number formatting
export const NUMBER_FORMATS = {
  CURRENCY_DP: 2,
  PERCENTAGE_DP: 1,
  AMOUNT_ROUNDING: 100,
};

// ============================================================================
// SPENDING CATEGORIES (50/30/20 RULE)
// ============================================================================

// Essential expenses (50%)
export const ESSENTIAL_SPENDING = new Set([
  "Groceries", "Food & Dining", "Health & Fitness", "Healthcare", "Medical",
  "Utilities", "Electricity", "Water", "Gas", "Rent", "Housing", "Insurance",
  "Bills & Utilities", "Transportation", "Fuel", "Petrol", "Auto & Transport",
  "Public Transport", "Essential Shopping", "Education", "Child Care",
  "Pet Care", "Loan Repayment", "Debt Payment", "Credit Card Payment",
]);

// Discretionary spending (30%)
export const DISCRETIONARY_SPENDING = new Set([
  "Entertainment", "Movies", "Dining Out", "Restaurants", "Travel", "Vacation",
  "Shopping", "Clothing", "Fashion", "Electronics", "Gadgets", "Hobbies",
  "Sports", "Gym", "Subscriptions", "Streaming", "Gaming", "Beauty & Spa",
  "Personal Care", "Gifts", "Donations", "Alcohol & Bars", "Luxury",
  "Home Decor", "Books", "Music",
]);

// Savings and investments (20%)
export const SAVINGS_INVESTMENTS = new Set([
  "Investment", "Investment Charges & Loss", "Investment Income", "Invest",
  "Grow Stocks", "Savings", "Fixed Deposit", "Recurring Deposit",
  "Mutual Funds", "Stocks", "Emergency Fund", "Retirement", "PPF", "EPF",
  "NPS", "Gold", "Crypto", "SIP",
]);

// Default budget split
export const DEFAULT_BUDGET_SPLIT = {
  essentials: 50,
  discretionary: 30,
  savings: 20,
};

// Category colors
export const CATEGORY_COLORS = {
  essentials: "#3b82f6",
  discretionary: "#f59e0b",
  savings: "#10b981",
  essentialsGradient: "from-blue-500 to-blue-600",
  discretionaryGradient: "from-amber-500 to-amber-600",
  savingsGradient: "from-green-500 to-green-600",
};