import { RequestHandler } from "express";
import { z } from "zod";
import { Expense, ExpenseInput } from "@shared/api";
import { ensureDbConnection } from "../db";
import { ExpenseModel } from "../models/Expense";
import mongoose from "mongoose";

const expenseInputSchema = z.object({
  description: z.string().min(1),
  amount: z.number().positive(),
  category: z.string().min(1),
  paymentMethod: z.string().min(1),
  date: z.string().min(1),
  taxApplicable: z.boolean(),
  taxAmount: z.number().min(0),
  notes: z.string().optional(),
});

const toApiExpense = (doc: {
  _id: { toString: () => string };
  userId: { toString: () => string };
  description: string;
  amount: number;
  category: string;
  paymentMethod: string;
  date: string;
  taxApplicable: boolean;
  taxAmount: number;
  notes?: string;
}): Expense => ({
  id: doc._id.toString(),
  description: doc.description,
  amount: doc.amount,
  category: doc.category,
  paymentMethod: doc.paymentMethod,
  date: doc.date,
  taxApplicable: doc.taxApplicable,
  taxAmount: doc.taxAmount,
  notes: doc.notes,
});

export const getExpenses: RequestHandler = (req, res) => {
  return (async () => {
    await ensureDbConnection();
    const userId = req.userId;
    if (!userId) return res.status(401).json({ message: "Unauthorized" });
    const docs = await ExpenseModel.find({ userId }).sort({ date: -1, createdAt: -1 }).lean();
    return res.status(200).json({ expenses: docs.map(toApiExpense) });
  })().catch(() => {
    return res.status(500).json({ message: "Failed to fetch expenses" });
  });
};

export const createExpense: RequestHandler = (req, res) => {
  return (async () => {
    await ensureDbConnection();
    const userId = req.userId;
    if (!userId) return res.status(401).json({ message: "Unauthorized" });
    const parsed = expenseInputSchema.safeParse(req.body as ExpenseInput);
    if (!parsed.success) {
      return res.status(400).json({ message: "Invalid expense payload" });
    }

    const created = await ExpenseModel.create({
      ...parsed.data,
      userId: new mongoose.Types.ObjectId(userId),
    });
    return res.status(201).json({ expense: toApiExpense(created.toObject()) });
  })().catch(() => {
    return res.status(500).json({ message: "Failed to create expense" });
  });
};

export const updateExpense: RequestHandler = (req, res) => {
  return (async () => {
    await ensureDbConnection();
    const userId = req.userId;
    if (!userId) return res.status(401).json({ message: "Unauthorized" });
    const parsed = expenseInputSchema.safeParse(req.body as ExpenseInput);
    if (!parsed.success) {
      return res.status(400).json({ message: "Invalid expense payload" });
    }

    const { id } = req.params;
    const updated = await ExpenseModel.findOneAndUpdate({ _id: id, userId }, parsed.data, {
      new: true,
      runValidators: true,
    }).lean();

    if (!updated) {
      return res.status(404).json({ message: "Expense not found" });
    }

    return res.status(200).json({ expense: toApiExpense(updated) });
  })().catch(() => {
    return res.status(500).json({ message: "Failed to update expense" });
  });
};

export const deleteExpense: RequestHandler = (req, res) => {
  return (async () => {
    await ensureDbConnection();
    const userId = req.userId;
    if (!userId) return res.status(401).json({ message: "Unauthorized" });
    const { id } = req.params;
    const deleted = await ExpenseModel.findOneAndDelete({ _id: id, userId }).lean();
    if (!deleted) {
      return res.status(404).json({ message: "Expense not found" });
    }

    return res.status(204).send();
  })().catch(() => {
    return res.status(500).json({ message: "Failed to delete expense" });
  });
};
