import React, { useState, useEffect } from "react";
import { fetchWithAuth } from "../services/api";

const API_BASE = process.env.REACT_APP_API_BASE;
// const API_BASE = "http://127.0.0.1:8000";

export default function JobHistory() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await fetchWithAuth(
          `${API_BASE}/Requesthelp/mechanic/job-history/`,
        );
        if (res && res.ok) {
          const data = await res.json();
          setJobs(data);
        } else {
          setError("Failed to fetch job history");
        }
      } catch (err) {
        setError("Error fetching job history");
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Job History</h1>
      {jobs.length === 0 ? (
        <p>No completed jobs yet.</p>
      ) : (
        jobs.map((job) => (
          <div
            key={job.id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              marginBottom: "10px",
              borderRadius: "5px",
            }}
          >
            <p>
              <strong>Vehicle:</strong> {job.vehicle_type}
            </p>
            <p>
              <strong>Problem:</strong> {job.problem}
            </p>
            <p>
              <strong>Status:</strong> Completed
            </p>
            <p>
              <strong>Contact:</strong> {job.contact_number}
            </p>
            <p>
              <strong>Created:</strong>{" "}
              {new Date(job.created_at).toLocaleString()}
            </p>
            {job.mechanic && (
              <p>
                <strong>Mechanic:</strong> {job.mechanic.shop_name} -{" "}
                {job.mechanic.phone}
              </p>
            )}
          </div>
        ))
      )}
    </div>
  );
}
