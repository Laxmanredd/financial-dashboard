/**
 * Core Type Definitions for Money Tracker
 */

// Money Flow Types
export type MoneyFlowType =
  | "Income"
  | "Expense"
  | "Transfer-In"
  | "Transfer-Out"
  | "Reimbursement"
  | "Investment";

export interface MoneyEntry {
  id: string;
  date: string | Date;
  time?: string;
  amount: number;
  flowType: MoneyFlowType;
  categoryLabel: string;
  subcategoryLabel: string;
  accountName: string;
  note?: string;
  description?: string;
  notes?: string;
  tags?: string[];
}

// Category mappings
export interface CategoryMapping {
  [category: string]: string[];
}

// Financial Year
export interface FiscalYearData {
  year: string;
  startDate: Date;
  endDate: Date;
}

// Budget Types
export interface BudgetItem {
  categoryLabel: string;
  amount: number;
  spent?: number;
  remaining?: number;
}

export interface SpendingBreakdown {
  essentials: number;
  discretionary: number;
  savings: number;
  percentages: {
    essentials: { percentage: number; amount: number };
    discretionary: { percentage: number; amount: number };
    savings: { percentage: number; amount: number };
  };
}

export interface MonthlySpendingData extends SpendingBreakdown {
  monthKey: string;
  income: number;
  expenses: number;
}

export interface YearlySpendingData extends SpendingBreakdown {
  year: string;
  income: number;
  expenses: number;
}

// Tax Planning Types
export interface TaxBracket {
  min: number;
  max: number;
  rate: number;
}

export interface TaxDeductionItem {
  name: string;
  amount: number;
  section?: string;
}

export interface TaxPlanningData {
  totalIncome: number;
  actualTdsPaid: number;
  calculatedGrossIncome: number;
  salaryIncome: number;
  bonusIncome: number;
  rsuIncome: number;
  rsuGrossIncome: number;
  rsuTaxPaid: number;
  otherIncome: number;
  taxableIncome: number;
  estimatedTax: number;
  cess: number;
  totalTaxLiability: number;
  deductions: TaxDeductionItem[];
  recommendations: Array<{
    priority?: string;
    message: string;
    action: string;
  }>;
  standardDeduction: number;
  taxRegime: "new" | "old";
}

export interface TaxPlanningResult {
  overall: TaxPlanningData;
  byFinancialYear: Record<string, TaxPlanningData>;
  availableYears: string[];
}

// Investment Types
export interface InvestmentEntry {
  date: string;
  type: "Buy" | "Sell" | "Dividend" | "Brokerage";
  amount: number;
  units?: number;
  price?: number;
  category?: string;
  subcategory?: string;
}

export interface InvestmentPerformance {
  totalCapitalDeployed: number;
  totalWithdrawals: number;
  currentValue: number;
  realizedGains: number;
  unrealizedGains: number;
  totalGains: number;
  roi: number;
  totalBrokerage: number;
  netGains: number;
  entries: InvestmentEntry[];
}

// Credit Card & Cashback Types
export interface CardBreakdownItem {
  card: string;
  spending: number;
  cashback: number;
  cashbackRate: number;
}

export interface CashbackMetrics {
  totalSpending: number;
  totalCashback: number;
  totalCashbackEarned: number;
  cashbackShared: number;
  actualCashback: number;
  totalCreditCardSpending: number;
  cashbackRate: number;
  byCard: Record<string, { spending: number; cashback: number }>;
  cardBreakdown: CardBreakdownItem[];
}

// Chart Data Types
export interface ChartDatasetItem {
  label?: string;
  data: number[];
  backgroundColor?: string | string[];
  borderColor?: string | string[];
  borderWidth?: number;
}

export interface ChartDataItem {
  labels: string[];
  datasets: ChartDatasetItem[];
}

export interface ChartConfigOptions {
  responsive?: boolean;
  maintainAspectRatio?: boolean;
  plugins?: {
    legend?: {
      position?: string;
      labels?: { color?: string; padding?: number };
    };
    tooltip?: {
      callbacks?: {
        label?: (context: any) => string;
      };
    };
  };
}

// Filter Types
export interface DateFilter {
  startDate?: Date;
  endDate?: Date;
}

export interface CategoryFilter {
  categories?: string[];
  subcategories?: string[];
}

export interface EntryFilter extends DateFilter, CategoryFilter {
  flowType?: MoneyFlowType;
  searchText?: string;
}

// Analytics & Insights Types
export type InsightType =
  | "pattern"
  | "anomaly"
  | "trend"
  | "seasonal"
  | "budget-alert"
  | "budget-warning";

export type InsightPriority = "high" | "medium" | "low";

export interface Insight {
  type: InsightType;
  priority: InsightPriority;
  title: string;
  message: string;
  action?: string;
  amount?: number;
  icon?: string;
}

export interface DayPatternItem {
  day: string;
  total: number;
  count: number;
  average: number;
}

export interface DayPatternData {
  dayData: DayPatternItem[];
  insights: Insight[];
  weekendAvg: number;
  weekdayAvg: number;
}

export interface SeasonalData {
  insights: Insight[];
  monthlyPatterns?: Record<string, number>;
}

export interface ComprehensiveInsights {
  all: Insight[];
  byType: {
    pattern: Insight[];
    anomaly: Insight[];
    trend: Insight[];
    seasonal: Insight[];
    budgetAlert: Insight[];
  };
  byPriority: {
    high: Insight[];
    medium: Insight[];
    low: Insight[];
  };
  dayPatterns: DayPatternData | null;
  seasonal: SeasonalData | null;
}

// Chart Data Types
export interface DataPoint {
  label: string;
  value: number;
}

export interface TimeSeriesPoint {
  date: string;
  income: number;
  expense: number;
  net?: number;
}

export interface CategoryDataItem {
  categoryLabel: string;
  amount: number;
  percentage?: number;
}

// Utility Types
export type SortDirection = "asc" | "desc";
export type ViewRange = "monthly" | "yearly" | "all-time";

export type EntrySortKey =
  | "date"
  | "time"
  | "accountName"
  | "categoryLabel"
  | "subcategoryLabel"
  | "note"
  | "amount"
  | "flowType"
  | "runningBalance";

export interface SortConfig<TKey extends string = string> {
  key: TKey;
  direction: SortDirection;
}

// Hook Return Types
export interface UniqueValueSets {
  flowTypes: string[];
  categories: string[];
  expenseCategories: string[];
  accounts: string[];
}

export interface DataFilters {
  searchTerm: string;
  flowType: string;
  categoryLabel: string;
  accountName: string;
  startDate: string;
  endDate: string;
}

// ===== TAX PLANNING TYPES =====

export interface TaxDeduction {
  section: string;
  name: string;
  amount: number;
  limit?: number;
  note?: string;
}

export interface TaxRecommendation {
  type: "saving" | "deduction" | "planning" | "action";
  priority: "high" | "medium" | "low";
  title: string;
  message: string;
  amount?: number;
  action?: string;
}

export interface TaxProjection {
  avgMonthlySalary: number;
  monthsRemaining: number;
  projectedAnnualSalary: number;
  projectedTaxableIncome: number;
  projectedTotalTax: number;
  additionalTaxLiability: number;
  currentTax: number;
}

export interface ComprehensiveTaxData extends TaxPlanningData {
  netIncome?: number;
  rsuIncomeReceived?: number;
  section80CInvestments?: number;
  section80CDeduction?: number;
  hraExemption?: number;
  professionalTax?: number;
  epfDeduction?: number;
  mealVoucherExemption?: number;
  calculatedTaxLiability?: number;
  note?: string;
  financialYear?: string;
}

export interface TaxChartData {
  incomeChartData: ChartDataItem;
  deductionsChartData: ChartDataItem;
}

// ===== INVESTMENT TYPES =====

export interface InvestmentMetrics {
  totalInvested: number;
  currentValue: number;
  totalGains: number;
  roi: number;
  xirr?: number;
  absoluteReturn: number;
}

export interface InvestmentHolding {
  name: string;
  invested: number;
  currentValue: number;
  gains: number;
  roi: number;
  allocation: number;
}

export interface InvestmentTrend {
  month: string;
  invested: number;
  value: number;
  gains: number;
}

export interface InvestmentAllocation {
  categoryLabel: string;
  amount: number;
  percentage: number;
  count: number;
}

export interface InvestmentAnalysis {
  metrics: InvestmentMetrics;
  holdings: InvestmentHolding[];
  trends: InvestmentTrend[];
  allocation: InvestmentAllocation[];
  recentEntries: InvestmentEntry[];
}

// ===== HOUSING & FAMILY TYPES =====

export interface FamilyExpenseItem {
  name: string;
  amount: number;
  categoryLabel: string;
  percentage: number;
}

export interface FamilyBreakdownItem {
  name: string;
  amount: number;
  percentage: number;
}

export interface FamilySpendingData {
  total: number;
  breakdown: FamilyBreakdownItem[];
  topExpenses: FamilyExpenseItem[];
  monthlyAverage: number;
}

export interface RentPayment {
  month: string;
  amount: number;
  date: string;
}

export interface UtilityBill {
  type: string;
  amount: number;
  month: string;
  date: string;
}

export interface HousingTrend {
  month: string;
  rent: number;
  utilities: number;
  maintenance: number;
  total: number;
}

export interface HousingData {
  totalHousingCost: number;
  rentPayments: RentPayment[];
  utilities: UtilityBill[];
  trends: HousingTrend[];
  monthlyAverage: number;
}

export interface FamilyHousingMetrics {
  familyData: FamilySpendingData;
  housingData: HousingData;
}

// ===== FOOD SPENDING TYPES =====

export interface FoodCategoryItem {
  categoryLabel: string;
  amount: number;
  percentage: number;
  transactionCount: number;
}

export interface FoodTrendPoint {
  month: string;
  total: number;
  dining: number;
  groceries: number;
  delivery: number;
}

export interface FoodSpendingMetrics {
  total: number;
  byCategory: FoodCategoryItem[];
  trends: FoodTrendPoint[];
  monthlyAverage: number;
}

// ===== CREDIT CARD OPTIMIZER TYPES =====

export interface CardRecommendation {
  categoryLabel: string;
  currentCard: string;
  recommendedCard: string;
  currentReward: number;
  potentialReward: number;
  additionalBenefit: number;
  reasoning: string;
}

export interface CardSpendingPattern {
  card: string;
  categories: Record<string, number>;
  totalSpending: number;
  totalRewards: number;
  utilizationRate: number;
}

export interface CreditCardOptimization {
  totalSpending: number;
  currentRewards: number;
  potentialRewards: number;
  additionalBenefits: number;
  recommendations: CardRecommendation[];
  cardPatterns: CardSpendingPattern[];
}

// ===== COMMUTE TYPES =====

export interface CommuteExpense {
  date: string;
  type: string;
  amount: number;
  mode: string;
}

export interface CommuteTrendPoint {
  month: string;
  total: number;
  byMode: Record<string, number>;
}

export interface CommuteMetrics {
  totalExpense: number;
  byMode: Record<string, { amount: number; count: number; percentage: number }>;
  trends: CommuteTrendPoint[];
  monthlyAverage: number;
  topRoutes?: string[];
}