import { useEffect, useState } from "react";
import JobForm from "../components/JobForm";
import JobTable from "../components/JobTable";
import ConfirmDialog from "../components/ConfirmDialog";
import { createJob, deleteJob, fetchJobs, updateJob } from "../services/jobService";

const STATUS_FILTERS = ["All", "Applied", "Interview", "Selected", "Rejected"];

function Applications() {
  const [jobs, setJobs] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const [showForm, setShowForm] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [jobToDelete, setJobToDelete] = useState(null);

  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  async function loadJobs(search = searchTerm, status = statusFilter) {
    setLoading(true);
    setErrorMessage("");

    try {
      const data = await fetchJobs(search, status);
      setJobs(data);
    } catch (err) {
      setErrorMessage(err.message || "Failed to load job applications.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    // Wait briefly so we do not call the API on every single keypress.
    const timer = setTimeout(() => {
      loadJobs(searchTerm, statusFilter);
    }, 250);

    return () => clearTimeout(timer);
  }, [searchTerm, statusFilter]);

  function openAddForm() {
    setEditingJob(null);
    setShowForm(true);
    setSuccessMessage("");
    setErrorMessage("");
  }

  function openEditForm(job) {
    setEditingJob(job);
    setShowForm(true);
    setSuccessMessage("");
    setErrorMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function closeForm() {
    setEditingJob(null);
    setShowForm(false);
  }

  async function handleSaveJob(formData) {
    setIsSaving(true);
    setSuccessMessage("");
    setErrorMessage("");

    try {
      if (editingJob) {
        const result = await updateJob(editingJob._id, formData);
        setSuccessMessage(result.message || "Job application updated successfully.");
      } else {
        const result = await createJob(formData);
        setSuccessMessage(result.message || "Job application added successfully.");
      }

      closeForm();
      await loadJobs(searchTerm, statusFilter);
    } catch (err) {
      setErrorMessage(err.message || "Failed to save job application.");
    } finally {
      setIsSaving(false);
    }
  }

  async function handleConfirmDelete() {
    if (!jobToDelete) return;

    setIsDeleting(true);
    setSuccessMessage("");
    setErrorMessage("");

    try {
      const result = await deleteJob(jobToDelete._id);
      setSuccessMessage(result.message || "Job application deleted successfully.");
      setJobToDelete(null);
      await loadJobs(searchTerm, statusFilter);
    } catch (err) {
      setErrorMessage(err.message || "Failed to delete job application.");
    } finally {
      setIsDeleting(false);
    }
  }

  function clearFilters() {
    setSearchTerm("");
    setStatusFilter("All");
  }

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Applications</h1>
          <p className="page-subtitle">
            Add, search, filter, update, and manage your saved applications.
          </p>
        </div>
        {!showForm && (
          <button type="button" className="btn btn-primary" onClick={openAddForm}>
            + Add Application
          </button>
        )}
      </div>

      {successMessage && <div className="alert alert-success">{successMessage}</div>}
      {errorMessage && <div className="alert alert-error">{errorMessage}</div>}

      {showForm && (
        <JobForm
          initialData={editingJob}
          onSubmit={handleSaveJob}
          onCancel={closeForm}
          isSubmitting={isSaving}
        />
      )}

      <section className="card">
        <div className="filter-bar">
          <div className="form-group search-group">
            <label htmlFor="searchCompany">Search by Company</label>
            <input
              id="searchCompany"
              type="text"
              placeholder="Type a company name..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>

          <div className="form-group status-filter-group">
            <label htmlFor="statusFilter">Filter by Status</label>
            <select
              id="statusFilter"
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              {STATUS_FILTERS.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          {(searchTerm || statusFilter !== "All") && (
            <button
              type="button"
              className="btn btn-secondary filter-clear-btn"
              onClick={clearFilters}
            >
              Clear
            </button>
          )}
        </div>

        {loading ? (
          <div className="loading-state">Loading applications...</div>
        ) : (
          <JobTable
            jobs={jobs}
            onEdit={openEditForm}
            onDelete={(job) => setJobToDelete(job)}
          />
        )}
      </section>

      {jobToDelete && (
        <ConfirmDialog
          title="Delete Job Application"
          message={`Are you sure you want to delete your application for "${jobToDelete.jobRole}" at "${jobToDelete.companyName}"? This action cannot be undone.`}
          onConfirm={handleConfirmDelete}
          onCancel={() => setJobToDelete(null)}
          isLoading={isDeleting}
        />
      )}
    </div>
  );
}

export default Applications;
