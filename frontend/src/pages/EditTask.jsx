import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/Api";

export default function EditTask() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [status, setStatus] = useState("TODO");
  const [users, setUsers] = useState([]);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch users first
        let usersList = [];
        try {
          const usersRes = await api.get("/users");
          usersList = usersRes.data || [];
          setUsers(usersList);
        } catch { 
          setUsers([]);
        }

        // Then fetch task
        const taskRes = await api.get(`/tasks/${id}`);
        const task = taskRes.data;
        setTitle(task.title || "");
        setDescription(task.description || "");
        setAssignedTo(task.assignedTo?.id?.toString() || "");
        setStatus(task.status || "TODO");
        setLoading(false);
      } catch (err) {
        console.error("Error loading task:", err);
        setApiError(err.response?.data?.message || "Failed to load task details. Please try again.");
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setApiError("");
    const newErrors = {};
    if (!title.trim()) newErrors.title = "Title is required";
    if (!assignedTo) newErrors.assignedTo = "Please assign this task";
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) { setSubmitting(false); return; }

    try {
      await api.put(`/tasks/${id}`, {
        title: title.trim(),
        description: description.trim(),
        assignedTo: parseInt(assignedTo),
        status,
      });
      navigate("/dashboard");
    } catch (err) {
      setApiError(err.response?.data?.message || "Failed to update task");
    } finally {
      setSubmitting(false);
    }
  };

  const getAssigneeName = () => users.find((u) => u.id === parseInt(assignedTo))?.name || "";

  const handleRetry = () => {
    setLoading(true);
    setApiError("");
    const fetchData = async () => {
      try {
        let usersList = [];
        try {
          const usersRes = await api.get("/users");
          usersList = usersRes.data || [];
          setUsers(usersList);
        } catch { 
          setUsers([]);
        }

        const taskRes = await api.get(`/tasks/${id}`);
        const task = taskRes.data;
        setTitle(task.title || "");
        setDescription(task.description || "");
        setAssignedTo(task.assignedTo?.id?.toString() || "");
        setStatus(task.status || "TODO");
        setLoading(false);
      } catch (err) {
        console.error("Error loading task:", err);
        setApiError(err.response?.data?.message || "Failed to load task details. Please try again.");
        setLoading(false);
      }
    };
    fetchData();
  };

  if (loading || apiError) {
    return (
      <div className="form-page">
        <div className="loading-box" style={{ width: "100%", maxWidth: 660 }}>
          {loading && (
            <>
              <div className="spinner spinner-dark" />
              <p>Loading task details...</p>
            </>
          )}
          {apiError && (
            <>
              <div style={{ color: "var(--red)", marginBottom: "16px", fontSize: "16px" }}>
                ⚠️ {apiError}
              </div>
              <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
                <button
                  onClick={handleRetry}
                  className="btn btn-primary"
                  style={{ padding: "10px 24px" }}
                >
                  Retry
                </button>
                <button
                  onClick={() => navigate("/dashboard")}
                  className="btn btn-secondary"
                  style={{ padding: "10px 24px" }}
                >
                  Back to Dashboard
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="form-page">
      <div className="form-shell">
        {/* Dark Header */}
        <div className="form-shell-top">
          <div className="form-shell-eyebrow">Task Management</div>
          <h1 className="form-shell-title">Edit Task</h1>
          <p className="form-shell-subtitle">Update task details and assignments</p>
        </div>

        {/* Form Body */}
        <div className="form-shell-body">
          {apiError && <div className="alert alert-error">{apiError}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">
                Task Title <span className="form-required">*</span>
              </label>
              <input
                type="text"
                placeholder="Enter task title"
                className={`form-input ${errors.title ? "is-error" : ""}`}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              {errors.title && <p className="form-error-msg">{errors.title}</p>}
            </div>

            <div className="form-group">
              <label className="form-label">
                Description <span className="form-optional">Optional</span>
              </label>
              <textarea
                placeholder="Add details about this task..."
                className="form-textarea form-input"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">
                  Status <span className="form-required">*</span>
                </label>
                <select
                  className="form-select form-input"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value="TODO">To Do</option>
                  <option value="IN_PROGRESS">In Progress</option>
                  <option value="DONE">Done</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">
                  Assign To <span className="form-required">*</span>
                </label>
                <select
                  className={`form-select form-input ${errors.assignedTo ? "is-error" : ""}`}
                  value={assignedTo}
                  onChange={(e) => setAssignedTo(e.target.value)}
                >
                  <option value="">Select team member...</option>
                  {users.map((user) => (
                    <option key={user.id} value={user.id}>
                      {user.name} — {user.role === "ADMIN" ? "Admin" : "Member"}
                    </option>
                  ))}
                </select>
                {errors.assignedTo && <p className="form-error-msg">{errors.assignedTo}</p>}
                {assignedTo && (
                  <p className="form-confirm">✓ Assigned to {getAssigneeName()}</p>
                )}
              </div>
            </div>

            <div className="form-actions">
              <button
                type="submit"
                disabled={submitting}
                className="btn btn-primary"
                style={{ flex: 1, justifyContent: "center", padding: "12px 22px" }}
              >
                {submitting ? (
                  <><div className="spinner" /><span>Updating...</span></>
                ) : (
                  "Update Task"
                )}
              </button>
              <button
                type="button"
                onClick={() => navigate("/dashboard")}
                className="btn btn-secondary"
                style={{ flex: 1, justifyContent: "center", padding: "12px 22px" }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
