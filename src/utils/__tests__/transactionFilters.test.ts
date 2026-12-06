import { describe, expect, it } from "@jest/globals";
import type { Transaction } from "../../types/transaction";
import { defaultTransactionFilters, filterTransactions, getCategoryFilterOptions } from "../transactionFilters";

const names = {
  incomeCategories: { incomeRent: "Rent", sameId: "Salary", foodIncome: "food" },
  expenseCategories: { expenseRent: "  rent  ", sameId: "Travel" },
};

function transaction(type: "INCOME" | "EXPENSE", id: string, date = "2099-12-31"): Transaction {
  const data = {
    id: `${type}-${id}`, categoryId: id, amount: 100,
    transactionDate: date, createdAt: "2026-12-05T00:00:00Z",
    notes: "", paymentMethodId: "cash", otherMethodName: null,
  };
  return type === "INCOME"
    ? { type, data: { ...data, incomeName: null } }
    : { type, data: { ...data, expenseName: null } };
}

describe("category name filters", () => {
  const income = transaction("INCOME", "incomeRent");
  const expense = transaction("EXPENSE", "expenseRent");
  const other = transaction("EXPENSE", "food");
  const records = [income, expense, other];

  it("shows one option for matching names across income and expenses", () => {
    const options = getCategoryFilterOptions(records, names);
    expect(options.map(option => option.name)).toEqual(["Food", "Rent"]);
    const rent = options.find(option => option.name === "Rent")!;
    expect(filterTransactions(records, { ...defaultTransactionFilters, categoryId: rent.id }, names))
      .toEqual([income, expense]);
    expect(income.data.categoryId).toBe("incomeRent");
    expect(expense.data.categoryId).toBe("expenseRent");
  });

  it.each(["INCOME", "EXPENSE"] as const)("combines category and %s type filters", type => {
    const option = getCategoryFilterOptions(records, names).find(option => option.name === "Rent")!;
    expect(filterTransactions(records, { ...defaultTransactionFilters, categoryId: option.id, type }, names))
      .toEqual([type === "INCOME" ? income : expense]);
  });

  it("combines custom and built-in labels but separates same IDs with different labels", () => {
    const options = getCategoryFilterOptions([
      other, transaction("INCOME", "foodIncome"),
      transaction("INCOME", "sameId"), transaction("EXPENSE", "sameId"),
    ], names);
    expect(options.map(option => option.name)).toEqual(["Food", "Salary", "Travel"]);
  });

  it("handles old records and unresolved names without dropping them", () => {
    const records = [transaction("INCOME", "other"), transaction("EXPENSE", "other")];
    const options = getCategoryFilterOptions(records, names);
    expect(options).toHaveLength(1);
    expect(filterTransactions(records, { ...defaultTransactionFilters, categoryId: options[0].id }, names)).toHaveLength(2);
  });

  it("includes future transactions and applies future year and date ranges", () => {
    expect(filterTransactions(records, { ...defaultTransactionFilters, year: 2099, startDate: "2099-12-01", endDate: "2099-12-31" }, names)).toHaveLength(3);
    expect(filterTransactions(records, { ...defaultTransactionFilters, endDate: "2026-12-31" }, names)).toEqual([]);
  });
});
