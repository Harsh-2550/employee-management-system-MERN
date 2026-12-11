import mongoose from "mongoose";

const payrollSchema = new mongoose.Schema(
  {
    employee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    month: {
      type: Number,
      required: true,
      min: 1,
      max: 12
    },
    year: {
      type: Number,
      required: true
    },
    basicSalary: {
      type: Number,
      required: true,
      min: 0
    },
    allowances: {
      hra: {
        type: Number,
        default: 0
      },
      transport: {
        type: Number,
        default: 0
      },
      medical: {
        type: Number,
        default: 0
      },
      other: {
        type: Number,
        default: 0
      }
    },
    bonus: {
      type: Number,
      default: 0,
      min: 0
    },
    deductions: {
      tax: {
        type: Number,
        default: 0
      },
      providentFund: {
        type: Number,
        default: 0
      },
      insurance: {
        type: Number,
        default: 0
      },
      other: {
        type: Number,
        default: 0
      }
    },
    grossSalary: {
      type: Number,
      required: true,
      min: 0
    },
    totalDeductions: {
      type: Number,
      required: true,
      min: 0
    },
    netSalary: {
      type: Number,
      required: true,
      min: 0
    },
    paymentStatus: {
      type: String,
      enum: ["pending", "processing", "paid", "failed"],
      default: "pending"
    },
    paymentMethod: {
      type: String,
      enum: ["bank_transfer", "cash", "upi", "cheque"],
      default: "bank_transfer"
    },
    transactionId: {
      type: String,
      default: null
    },
},
  {
    timestamps: true
  }
);

// One payroll record per employee per month
payrollSchema.index(
  { employee: 1, month: 1, year: 1 },
  { unique: true }
);

const Payroll = mongoose.model("Payroll", payrollSchema);

export default Payroll;
