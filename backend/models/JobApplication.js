const mongoose = require("mongoose");

const JOB_TYPES = ["Full-time", "Part-time", "Internship", "Contract"];
const APPLICATION_STATUSES = ["Applied", "Interview", "Selected", "Rejected"];

const isValidWebsite = (value) => {
  if (!value) {
    return true;
  }

  try {
    const parsedUrl = new URL(value);
    return parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:";
  } catch {
    return false;
  }
};

const jobApplicationSchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      required: [true, "Company name is required"],
      trim: true,
      maxlength: [100, "Company name cannot exceed 100 characters"],
    },
    jobRole: {
      type: String,
      required: [true, "Job role is required"],
      trim: true,
      maxlength: [100, "Job role cannot exceed 100 characters"],
    },
    jobLocation: {
      type: String,
      required: [true, "Job location is required"],
      trim: true,
      maxlength: [100, "Job location cannot exceed 100 characters"],
    },
    appliedDate: {
      type: Date,
      required: [true, "Applied date is required"],
    },
    jobType: {
      type: String,
      required: [true, "Job type is required"],
      enum: {
        values: JOB_TYPES,
        message: `Job type must be one of: ${JOB_TYPES.join(", ")}`,
      },
    },
    status: {
      type: String,
      required: [true, "Application status is required"],
      enum: {
        values: APPLICATION_STATUSES,
        message: `Status must be one of: ${APPLICATION_STATUSES.join(", ")}`,
      },
      default: "Applied",
    },
    jobDescription: {
      type: String,
      trim: true,
      maxlength: [2000, "Job description cannot exceed 2000 characters"],
      default: "",
    },
    companyWebsite: {
      type: String,
      trim: true,
      default: "",
      validate: {
        validator: isValidWebsite,
        message: "Company website must be a valid http:// or https:// URL",
      },
    },
  },
  {
    timestamps: true,
  }
);

const JobApplication = mongoose.model("JobApplication", jobApplicationSchema);

module.exports = {
  JobApplication,
  JOB_TYPES,
  APPLICATION_STATUSES,
};
