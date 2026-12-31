import { useEffect, useState } from "react";

const JOB_TYPES = ["Full-time", "Part-time", "Internship", "Contract"];
const STATUS_OPTIONS = ["Applied", "Interview", "Selected", "Rejected"];

function getToday() {
  return new Date().toISOString().split("T")[0];
}

function getEmptyForm() {
  return {
    companyName: "",
    jobRole: "",
    jobLocation: "",
    appliedDate: getToday(),
    jobType: "Full-time",
    status: "Applied",
    jobDescription: "",
    companyWebsite: "",
  };
}

function JobForm({ initialData, onSubmit, onCancel, isSubmitting }) {
  const [formData, setFormData] = useState(getEmptyForm());
  const [error, setError] = useState("");

  useEffect(() => {
    if (initialData) {
      setFormData({
        companyName: initialData.companyName || "",
        jobRole: initialData.jobRole || "",
        jobLocation: initialData.jobLocation || "",
        appliedDate: initialData.appliedDate
          ? initialData.appliedDate.split("T")[0]
          : getToday(),
        jobType: initialData.jobType || "Full-time",
        status: initialData.status || "Applied",
        jobDescription: initialData.jobDescription || "",
        companyWebsite: initialData.companyWebsite || "",
      });
    } else {
      setFormData(getEmptyForm());
    }
    setError("");
  }, [initialData]);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  }

  function validateForm() {
    if (!formData.companyName.trim()) {
      return "Company name is required.";
    }
    if (formData.companyName.trim().length > 100) {
      return "Company name cannot exceed 100 characters.";
    }
    if (!formData.jobRole.trim()) {
      return "Job role is required.";
    }
    if (formData.jobRole.trim().length > 100) {
      return "Job role cannot exceed 100 characters.";
    }
    if (!formData.jobLocation.trim()) {
      return "Job location is required.";
    }
    if (formData.jobLocation.trim().length > 100) {
      return "Job location cannot exceed 100 characters.";
    }
    if (!formData.appliedDate) {
      return "Applied date is required.";
    }
    if (formData.jobDescription.trim().length > 2000) {
      return "Job description cannot exceed 2000 characters.";
    }

    if (formData.companyWebsite.trim()) {
      try {
        const url = new URL(formData.companyWebsite.trim());
        if (url.protocol !== "http:" && url.protocol !== "https:") {
          return "Company website must start with http:// or https://";
        }
      } catch {
        return "Please enter a valid company website URL (e.g. https://example.com).";
      }
    }

    return "";
  }

  function handleSubmit(event) {
    event.preventDefault();

    const validationMessage = validateForm();
    if (validationMessage) {
      setError(validationMessage);
      return;
    }

    setError("");
    onSubmit({
      companyName: formData.companyName.trim(),
      jobRole: formData.jobRole.trim(),
      jobLocation: formData.jobLocation.trim(),
      appliedDate: formData.appliedDate,
      jobType: formData.jobType,
      status: formData.status,
      jobDescription: formData.jobDescription.trim(),
      companyWebsite: formData.companyWebsite.trim(),
    });
  }

  const isEditing = Boolean(initialData);

  return (
    <section className="card">
      <div className="card-header">
        <h2>{isEditing ? "Edit Job Application" : "Add Job Application"}</h2>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <form className="job-form" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="companyName">Company Name *</label>
            <input
              id="companyName"
              name="companyName"
              type="text"
              maxLength={100}
              placeholder="e.g. Acme Software"
              value={formData.companyName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="jobRole">Job Role *</label>
            <input
              id="jobRole"
              name="jobRole"
              type="text"
              maxLength={100}
              placeholder="e.g. Junior Full-Stack Developer"
              value={formData.jobRole}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="jobLocation">Job Location *</label>
            <input
              id="jobLocation"
              name="jobLocation"
              type="text"
              maxLength={100}
              placeholder="e.g. Bengaluru / Remote"
              value={formData.jobLocation}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="appliedDate">Applied Date *</label>
            <input
              id="appliedDate"
              name="appliedDate"
              type="date"
              value={formData.appliedDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="jobType">Job Type *</label>
            <select
              id="jobType"
              name="jobType"
              value={formData.jobType}
              onChange={handleChange}
            >
              {JOB_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="status">Application Status *</label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              {STATUS_OPTIONS.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group form-group-full">
            <label htmlFor="companyWebsite">Company Website</label>
            <input
              id="companyWebsite"
              name="companyWebsite"
              type="url"
              placeholder="https://example.com"
              value={formData.companyWebsite}
              onChange={handleChange}
            />
          </div>

          <div className="form-group form-group-full">
            <label htmlFor="jobDescription">Job Description</label>
            <textarea
              id="jobDescription"
              name="jobDescription"
              rows="3"
              maxLength={2000}
              placeholder="Add key requirements, notes, or interview details..."
              value={formData.jobDescription}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
            {isSubmitting
              ? "Saving..."
              : isEditing
                ? "Update Application"
                : "Save Application"}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
}

export default JobForm;
