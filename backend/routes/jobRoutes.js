const express = require("express");
const {
  getAllJobs,
  getJobStats,
  getJobById,
  createJob,
  updateJob,
  deleteJob,
} = require("../controllers/jobController");

const router = express.Router();

// Keep /stats before /:id so Express does not treat "stats" as a job ID.
router.get("/stats", getJobStats);
router.get("/", getAllJobs);
router.get("/:id", getJobById);
router.post("/", createJob);
router.put("/:id", updateJob);
router.delete("/:id", deleteJob);

module.exports = router;
