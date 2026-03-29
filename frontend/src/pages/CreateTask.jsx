import { useState, useEffect } from "react";
import api from "../services/Api";
import { useNavigate } from "react-router-dom";

export default function CreateTask() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("TODO");
  const [assignedTo, setAssignedTo] = useState("");
  const [users, setUsers] = useState([]);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/users").then((res) => setUsers(res.data || [])).catch(() => setUsers([]));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setApiError("");
    const newErrors = {};
    if (!title.trim()) newErrors.title = "Title is required";
    if (!assignedTo) newErrors.assignedTo = "Please assign this task";
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) { setLoading(false); return; }

    try {
      await api.post("/tasks", {
        title: title.trim(),
        description: description.trim(),
        status,
        assignedTo: parseInt(assignedTo),
      });
      navigate("/dashboard");
    } catch (err) {
      setApiError(err.response?.data?.message || "Failed to create task");
    } finally {
      setLoading(false);
    }
  };

  const getAssigneeName = () => {
    if (!assignedTo) return "";
    return users.find((u) => u.id === parseInt(assignedTo))?.name || "";
  };

  return (
    <div className="form-page">
      <div className="form-shell">
        {/* Dark Header */}
        <div className="form-shell-top">
          <div className="form-shell-eyebrow">Task Management</div>
          <h1 className="form-shell-title">Create New Task</h1>
          <p className="form-shell-subtitle">Add a task and assign it to a team member</p>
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
                placeholder="What needs to be done?"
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
                placeholder="Add more context or details..."
                className="form-textarea form-input"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Status</label>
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
                  {users.length === 0 && <option disabled>No users available</option>}
                </select>
                {errors.assignedTo && <p className="form-error-msg">{errors.assignedTo}</p>}
                {assignedTo && (
                  <p className="form-confirm"> Assigned to {getAssigneeName()}</p>
                )}
              </div>
            </div>

            <div className="form-actions">
              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary"
                style={{ flex: 1, justifyContent: "center", padding: "12px 22px" }}
              >
                {loading ? (
                  <><div className="spinner" /><span>Creating...</span></>
                ) : (
                  "Create Task"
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
