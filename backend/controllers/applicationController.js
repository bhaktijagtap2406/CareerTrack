const Application = require("../models/Application");

const addDays = (date, days) => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
};

// GET all applications belonging to logged-in user
const getApplications = async (req, res) => {
  try {
    const applications = await Application.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: applications.length,
      applications,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch applications",
    });
  }
};

// CREATE application
const createApplication = async (req, res) => {
  try {
    const {
      company,
      role,
      status,
      salary,
      appliedDate,
      interviewDate,
      followUpDate,
      notes,
    } = req.body;

    if (
      typeof company !== "string" ||
      !company.trim() ||
      typeof role !== "string" ||
      !role.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Company and role are required",
      });
    }

    const initialStatus = status || "Applied";
    const applicationDate = appliedDate
      ? new Date(appliedDate)
      : new Date();

    let promptStage = "awaiting_interview";
    let nextPromptAt = addDays(applicationDate, 3);

    if (initialStatus === "Interview") {
      promptStage = "awaiting_result";
      nextPromptAt = interviewDate
        ? addDays(new Date(interviewDate), 2)
        : addDays(new Date(), 3);
    }

    if (["Selected", "Rejected"].includes(initialStatus)) {
      promptStage = "completed";
      nextPromptAt = null;
    }

    const application = await Application.create({
      user: req.user.id,
      company,
      role,
      status: initialStatus,
      salary,
      appliedDate: applicationDate,
      interviewDate,
      followUpDate,
      notes,
      promptStage,
      nextPromptAt,
    });

    return res.status(201).json({
      success: true,
      message: "Application created successfully",
      application,
    });
  } catch (error) {
    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to create application",
    });
  }
};

// UPDATE application
const updateApplication = async (req, res) => {
  try {
    const allowedFields = [
      "company",
      "role",
      "status",
      "salary",
      "appliedDate",
      "interviewDate",
      "followUpDate",
      "promptStage",
      "nextPromptAt",
      "notes",
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid fields provided for update",
      });
    }

    // Keep prompt stage consistent when status is changed manually.
    if (
      Object.prototype.hasOwnProperty.call(updates, "status") &&
      !Object.prototype.hasOwnProperty.call(updates, "promptStage")
    ) {
      if (updates.status === "Interview") {
        updates.promptStage = "awaiting_result";
        updates.nextPromptAt = updates.interviewDate
          ? addDays(new Date(updates.interviewDate), 2)
          : addDays(new Date(), 3);
      } else if (["Selected", "Rejected"].includes(updates.status)) {
        updates.promptStage = "completed";
        updates.nextPromptAt = null;
      } else if (updates.status === "Applied") {
        updates.promptStage = "awaiting_interview";
        updates.nextPromptAt = addDays(new Date(), 3);
      }
    }

    const application = await Application.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      { $set: updates },
      { new: true, runValidators: true },
    );

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Application updated successfully",
      application,
    });
  } catch (error) {
    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to update application",
    });
  }
};

// DELETE application
const deleteApplication = async (req, res) => {
  try {
    const application = await Application.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Application deleted successfully",
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to delete application",
    });
  }
};

module.exports = {
  getApplications,
  createApplication,
  updateApplication,
  deleteApplication,
};