const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    company: {
      type: String,
      required: true,
      trim: true,
      validate: {
        validator: (value) => value.length > 0,
        message: "Company name cannot be empty",
      },
    },
    role: {
      type: String,
      required: true,
      trim: true,
      validate: {
        validator: (value) => value.length > 0,
        message: "Job role cannot be empty",
      },
    },
    status: {
      type: String,
      enum: ["Applied", "Interview", "Selected", "Rejected"],
      default: "Applied",
    },
    salary: {
      type: Number,
      min: 0,
      default: null,
    },
    appliedDate: {
      type: Date,
      default: Date.now,
    },
    interviewDate: {
      type: Date,
      default: null,
    },
    followUpDate: {
      type: Date,
      default: null,
    },
    promptStage: {
      type: String,
      enum: [
        "awaiting_interview",
        "awaiting_result",
        "completed",
      ],
      default: "awaiting_interview",
    },
    nextPromptAt: {
      type: Date,
      default: null,
    },
    notes: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: "",
    },
  },
  { timestamps: true },
);

applicationSchema.index({ user: 1, createdAt: -1 });
applicationSchema.index({ user: 1, nextPromptAt: 1 });

module.exports = mongoose.model("Application", applicationSchema);