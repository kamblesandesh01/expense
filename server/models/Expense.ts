import mongoose, { Model, Schema } from "mongoose";

export interface ExpenseDocument {
  userId: mongoose.Types.ObjectId;
  description: string;
  amount: number;
  category: string;
  paymentMethod: string;
  date: string;
  taxApplicable: boolean;
  taxAmount: number;
  notes?: string;
}

const expenseSchema = new Schema<ExpenseDocument>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    description: { type: String, required: true, trim: true },
    amount: { type: Number, required: true },
    category: { type: String, required: true },
    paymentMethod: { type: String, required: true },
    date: { type: String, required: true },
    taxApplicable: { type: Boolean, required: true },
    taxAmount: { type: Number, required: true },
    notes: { type: String, required: false },
  },
  { timestamps: true },
);

const existingExpenseModel = mongoose.models.Expense as
  | Model<ExpenseDocument>
  | undefined;
export const ExpenseModel =
  existingExpenseModel ??
  mongoose.model<ExpenseDocument>("Expense", expenseSchema);
