import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { DEFAULT_BUDGET_SPLIT } from "../constants";
import type { MoneyEntry } from "../types";

/**
 * Budget split interface for 50/30/20 rule
 */
interface BudgetSplit {
  essentials: number;
  discretionary: number;
  savings: number;
}

/**
 * Custom spending categories
 */
interface SpendingCategories {
  essentials: string[];
  discretionary: string[];
  savings: string[];
}

/**
 * User budget preferences
 */
interface BudgetConfig {
  split: BudgetSplit;
  customCategories: SpendingCategories;
}

/**
 * Date selection range
 */
interface DateWindow {
  start: Date | null;
  end: Date | null;
}

/**
 * Money Tracker Store State
 */
interface MoneyTrackerState {
  // Data
  moneyEntries: MoneyEntry[];
  dateWindow: DateWindow;
  budgetConfig: BudgetConfig;
  isLoading: boolean;
  errorMessage: string | null;

  // Actions
  setMoneyEntries: (entries: MoneyEntry[]) => void;
  updateDateWindow: (start: Date | null, end: Date | null) => void;
  updateBudgetSplit: (split: BudgetSplit) => void;
  updateSpendingCategories: (type: keyof SpendingCategories, categories: string[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearError: () => void;
  resetStore: () => void;
}

/**
 * Initial state values
 */
const initialStoreState = {
  moneyEntries: [],
  dateWindow: { start: null, end: null },
  budgetConfig: {
    split: DEFAULT_BUDGET_SPLIT,
    customCategories: {
      essentials: [],
      discretionary: [],
      savings: [],
    },
  },
  isLoading: false,
  errorMessage: null,
};

/**
 * Money Tracker Store using Zustand
 * 
 * Features:
 * - Persistent localStorage
 * - Type-safe state management  
 * - Selective subscriptions for performance
 * - DevTools support
 *
 * @example
 * // Get entries
 * const entries = useMoneyTracker((state) => state.moneyEntries);
 * 
 * // Update entries
 * const setEntries = useMoneyTracker((state) => state.setMoneyEntries);
 * setEntries(newEntries);
 *
 * @example
 * // Multiple selections
 * const { entries, loading, setLoading } = useMoneyTracker((state) => ({
 *   entries: state.moneyEntries,
 *   loading: state.isLoading,
 *   setLoading: state.setLoading,
 * }));
 */
export const useMoneyTracker = create<MoneyTrackerState>()(
  persist(
    (set) => ({
      ...initialStoreState,

      // Data actions
      setMoneyEntries: (entries) => set({ moneyEntries: entries }),

      updateDateWindow: (start, end) => set({ dateWindow: { start, end } }),

      updateBudgetSplit: (split) =>
        set((state) => ({
          budgetConfig: {
            ...state.budgetConfig,
            split,
          },
        })),

      updateSpendingCategories: (type, categories) =>
        set((state) => ({
          budgetConfig: {
            ...state.budgetConfig,
            customCategories: {
              ...state.budgetConfig.customCategories,
              [type]: categories,
            },
          },
        })),

      setLoading: (loading) => set({ isLoading: loading }),

      setError: (error) => set({ errorMessage: error }),

      clearError: () => set({ errorMessage: null }),

      resetStore: () => set(initialStoreState),
    }),
    {
      name: "money-tracker-storage",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        budgetConfig: state.budgetConfig,
        // Entries are loaded from CSV, not persisted
        // Loading/error states are session-only
      }),
    }
  )
);

/**
 * Selector hooks for common use cases
 * Optimized subscriptions to specific state slices
 */

// Entry data
export const useMoneyEntries = () => useMoneyTracker((state) => state.moneyEntries);
export const useSetMoneyEntries = () => useMoneyTracker((state) => state.setMoneyEntries);

// Date selection
export const useDateWindow = () => useMoneyTracker((state) => state.dateWindow);
export const useUpdateDateWindow = () => useMoneyTracker((state) => state.updateDateWindow);

// Budget settings
export const useBudgetConfig = () => useMoneyTracker((state) => state.budgetConfig);
export const useUpdateBudgetSplit = () => useMoneyTracker((state) => state.updateBudgetSplit);
export const useUpdateSpendingCategories = () =>
  useMoneyTracker((state) => state.updateSpendingCategories);

// Loading & errors
export const useLoadingState = () => useMoneyTracker((state) => state.isLoading);
export const useSetLoading = () => useMoneyTracker((state) => state.setLoading);
export const useErrorState = () => useMoneyTracker((state) => state.errorMessage);
export const useSetError = () => useMoneyTracker((state) => state.setError);
export const useClearError = () => useMoneyTracker((state) => state.clearError);