import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import JobTable from "../components/JobTable";
import { fetchJobs, fetchJobStats } from "../services/jobService";

function Dashboard() {
  const [stats, setStats] = useState({
    total: 0,
    applied: 0,
    interview: 0,
    selected: 0,
    rejected: 0,
  });
  const [recentJobs, setRecentJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDashboard() {
      setLoading(true);
      setError("");

      try {
        const statsData = await fetchJobStats();
        const jobsData = await fetchJobs();
        setStats(statsData);
        setRecentJobs(jobsData.slice(0, 5));
      } catch (err) {
        setError(err.message || "Could not load dashboard data. Check if backend is running.");
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, []);

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p className="page-subtitle">
            Track the progress of all your job applications at a glance.
          </p>
        </div>
        <Link to="/applications" className="btn btn-primary">
          Manage Applications
        </Link>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {loading ? (
        <div className="card loading-state">Loading dashboard...</div>
      ) : (
        <>
          <section className="stats-grid" aria-label="Application statistics">
            <div className="stat-card stat-total">
              <span className="stat-label">Total Applications</span>
              <strong className="stat-value">{stats.total}</strong>
            </div>

            <div className="stat-card stat-applied">
              <span className="stat-label">Applied</span>
              <strong className="stat-value">{stats.applied}</strong>
            </div>

            <div className="stat-card stat-interview">
              <span className="stat-label">Interview</span>
              <strong className="stat-value">{stats.interview}</strong>
            </div>

            <div className="stat-card stat-selected">
              <span className="stat-label">Selected</span>
              <strong className="stat-value">{stats.selected}</strong>
            </div>

            <div className="stat-card stat-rejected">
              <span className="stat-label">Rejected</span>
              <strong className="stat-value">{stats.rejected}</strong>
            </div>
          </section>

          <section className="card">
            <div className="card-header">
              <h2>Recent Applications</h2>
              <Link to="/applications" className="text-link">
                View all &rarr;
              </Link>
            </div>
            <JobTable jobs={recentJobs} showActions={false} />
          </section>
        </>
      )}
    </div>
  );
}

export default Dashboard;
