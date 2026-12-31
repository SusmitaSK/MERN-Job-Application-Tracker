const formatDate = (dateValue) => {
  if (!dateValue) return "—";
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const getStatusClass = (status) => {
  const normalized = (status || "").toLowerCase();
  return `status-badge status-${normalized}`;
};

function JobTable({ jobs, onEdit, onDelete, showActions = true }) {
  if (jobs.length === 0) {
    return (
      <div className="empty-state">
        <p>No job applications found.</p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="jobs-table">
        <thead>
          <tr>
            <th>Company</th>
            <th>Job Role</th>
            <th>Location</th>
            <th>Type</th>
            <th>Applied Date</th>
            <th>Status</th>
            {showActions && <th className="actions-col">Actions</th>}
          </tr>
        </thead>
        <tbody>
          {jobs.map((job) => (
            <tr key={job._id}>
              <td>
                <div className="company-cell">
                  <strong>{job.companyName}</strong>
                  {job.companyWebsite && (
                    <a
                      href={job.companyWebsite}
                      target="_blank"
                      rel="noreferrer"
                      className="company-link"
                    >
                      Website
                    </a>
                  )}
                </div>
              </td>
              <td>{job.jobRole}</td>
              <td>{job.jobLocation}</td>
              <td>{job.jobType}</td>
              <td>{formatDate(job.appliedDate)}</td>
              <td>
                <span className={getStatusClass(job.status)}>{job.status}</span>
              </td>
              {showActions && (
                <td className="actions-col">
                  <div className="row-actions">
                    <button
                      type="button"
                      className="btn btn-small btn-secondary"
                      onClick={() => onEdit(job)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="btn btn-small btn-danger"
                      onClick={() => onDelete(job)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default JobTable;
