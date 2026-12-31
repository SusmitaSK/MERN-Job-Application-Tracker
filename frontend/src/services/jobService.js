const API_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";
const JOBS_URL = API_URL.replace(/\/$/, "") + "/jobs";

async function parseResponse(response) {
  let data = null;

  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    const message = data && data.message ? data.message : "Something went wrong";
    throw new Error(message);
  }

  return data;
}

export async function fetchJobs(search = "", status = "All") {
  const params = new URLSearchParams();

  if (search.trim()) {
    params.append("search", search.trim());
  }
  if (status && status !== "All") {
    params.append("status", status);
  }

  const query = params.toString();
  const url = query ? `${JOBS_URL}?${query}` : JOBS_URL;

  const response = await fetch(url);
  return parseResponse(response);
}

export async function fetchJobStats() {
  const response = await fetch(`${JOBS_URL}/stats`);
  return parseResponse(response);
}

export async function createJob(jobData) {
  const response = await fetch(JOBS_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(jobData),
  });
  return parseResponse(response);
}

export async function updateJob(id, jobData) {
  const response = await fetch(`${JOBS_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(jobData),
  });
  return parseResponse(response);
}

export async function deleteJob(id) {
  const response = await fetch(`${JOBS_URL}/${id}`, {
    method: "DELETE",
  });
  return parseResponse(response);
}
