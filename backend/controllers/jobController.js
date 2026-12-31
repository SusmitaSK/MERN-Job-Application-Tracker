const mongoose = require("mongoose");
const {
  JobApplication,
  JOB_TYPES,
  APPLICATION_STATUSES,
} = require("../models/JobApplication");

// Escape special characters so company names like "C++" work in regex search.
function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function readJobInput(body) {
  const input = body && typeof body === "object" && !Array.isArray(body) ? body : {};

  return {
    companyName: typeof input.companyName === "string" ? input.companyName.trim() : "",
    jobRole: typeof input.jobRole === "string" ? input.jobRole.trim() : "",
    jobLocation: typeof input.jobLocation === "string" ? input.jobLocation.trim() : "",
    appliedDate: input.appliedDate,
    jobType: input.jobType,
    status: input.status || "Applied",
    jobDescription:
      typeof input.jobDescription === "string" ? input.jobDescription.trim() : "",
    companyWebsite:
      typeof input.companyWebsite === "string" ? input.companyWebsite.trim() : "",
  };
}

function checkJobInput(data) {
  const errors = [];

  if (!data.companyName) {
    errors.push("Company name is required");
  }
  if (!data.jobRole) {
    errors.push("Job role is required");
  }
  if (!data.jobLocation) {
    errors.push("Job location is required");
  }
  if (!data.appliedDate || Number.isNaN(new Date(data.appliedDate).getTime())) {
    errors.push("A valid applied date is required");
  }
  if (!JOB_TYPES.includes(data.jobType)) {
    errors.push("Job type must be Full-time, Part-time, Internship, or Contract");
  }
  if (!APPLICATION_STATUSES.includes(data.status)) {
    errors.push("Status must be Applied, Interview, Selected, or Rejected");
  }

  if (data.companyWebsite) {
    try {
      const url = new URL(data.companyWebsite);
      if (url.protocol !== "http:" && url.protocol !== "https:") {
        errors.push("Company website must start with http:// or https://");
      }
    } catch {
      errors.push("Company website must be a valid URL");
    }
  }

  return errors;
}

// GET /api/jobs
async function getAllJobs(req, res, next) {
  try {
    const { search, status } = req.query;
    const query = {};

    if (search && search.trim()) {
      query.companyName = {
        $regex: escapeRegex(search.trim()),
        $options: "i",
      };
    }

    if (status && status !== "All") {
      if (!APPLICATION_STATUSES.includes(status)) {
        return res.status(400).json({
          message: `Invalid status filter. Allowed values: ${APPLICATION_STATUSES.join(", ")}`,
        });
      }
      query.status = status;
    }

    const jobs = await JobApplication.find(query).sort({
      appliedDate: -1,
      createdAt: -1,
    });

    return res.status(200).json(jobs);
  } catch (err) {
    return next(err);
  }
}

// GET /api/jobs/stats
async function getJobStats(req, res, next) {
  try {
    const total = await JobApplication.countDocuments();
    const applied = await JobApplication.countDocuments({ status: "Applied" });
    const interview = await JobApplication.countDocuments({ status: "Interview" });
    const selected = await JobApplication.countDocuments({ status: "Selected" });
    const rejected = await JobApplication.countDocuments({ status: "Rejected" });

    return res.status(200).json({ total, applied, interview, selected, rejected });
  } catch (err) {
    return next(err);
  }
}

// GET /api/jobs/:id
async function getJobById(req, res, next) {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid job application ID" });
    }

    const job = await JobApplication.findById(id);
    if (!job) {
      return res.status(404).json({ message: "Job application not found" });
    }

    return res.status(200).json(job);
  } catch (err) {
    return next(err);
  }
}

// POST /api/jobs
async function createJob(req, res, next) {
  try {
    const data = readJobInput(req.body);
    const errors = checkJobInput(data);

    if (errors.length > 0) {
      return res.status(400).json({ message: errors.join(". "), errors });
    }

    const job = await JobApplication.create(data);
    return res.status(201).json({
      message: "Job application added successfully",
      data: job,
    });
  } catch (err) {
    return next(err);
  }
}

// PUT /api/jobs/:id
async function updateJob(req, res, next) {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid job application ID" });
    }

    const data = readJobInput(req.body);
    const errors = checkJobInput(data);

    if (errors.length > 0) {
      return res.status(400).json({ message: errors.join(". "), errors });
    }

    // runValidators makes Mongoose check schema rules during updates too.
    const updatedJob = await JobApplication.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    });

    if (!updatedJob) {
      return res.status(404).json({ message: "Job application not found" });
    }

    return res.status(200).json({
      message: "Job application updated successfully",
      data: updatedJob,
    });
  } catch (err) {
    return next(err);
  }
}

// DELETE /api/jobs/:id
async function deleteJob(req, res, next) {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid job application ID" });
    }

    const deletedJob = await JobApplication.findByIdAndDelete(id);
    if (!deletedJob) {
      return res.status(404).json({ message: "Job application not found" });
    }

    return res.status(200).json({
      message: "Job application deleted successfully",
      data: deletedJob,
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  getAllJobs,
  getJobStats,
  getJobById,
  createJob,
  updateJob,
  deleteJob,
};
