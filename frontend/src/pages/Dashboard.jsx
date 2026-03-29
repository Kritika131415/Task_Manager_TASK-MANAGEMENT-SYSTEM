import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/Api";
import TaskTable from "../components/TaskTable";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [assigneeFilter, setAssigneeFilter] = useState("ALL");
  const [searchTerm, setSearchTerm] = useState("");
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) { navigate("/"); return; }
        const tasksRes = await api.get("/tasks");
        setTasks(tasksRes.data);
        try {
          const usersRes = await api.get("/users");
          setUsers(usersRes.data);
        } catch { setUsers([]); }
        setLoading(false);
      } catch {
        setError("Failed to load data");
        setLoading(false);
      }
    };
    fetchData();
  }, [navigate]);

  useEffect(() => {
    let filtered = tasks;
    if (statusFilter !== "ALL") filtered = filtered.filter((t) => t.status === statusFilter);
    if (assigneeFilter !== "ALL") filtered = filtered.filter((t) => t.assignedTo?.id === parseInt(assigneeFilter));
    if (searchTerm.trim()) filtered = filtered.filter((t) => t.title.toLowerCase().includes(searchTerm.toLowerCase()));
    setFilteredTasks(filtered);
  }, [tasks, statusFilter, assigneeFilter, searchTerm]);

  const handleEdit = (taskId) => navigate(`/edit-task/${taskId}`);
  
  const handleStatusChange = async (taskId, newStatus) => {
    try {
      const taskToUpdate = tasks.find(t => t.id === taskId);
      // Send only the fields that TaskRequest expects
      await api.put(`/tasks/${taskId}`, {
        title: taskToUpdate.title,
        description: taskToUpdate.description,
        status: newStatus,
        assignedTo: taskToUpdate.assignedTo?.id || null,
      });
      const updatedTasks = tasks.map((t) =>
        t.id === taskId ? { ...t, status: newStatus } : t
      );
      setTasks(updatedTasks);
    } catch (err) {
      console.error("Status update error:", err);
      alert("Failed to update task status");
    }
  };
  
  const handleDelete = async (taskId) => {
    if (!window.confirm("Delete this task?")) return;
    try {
      await api.delete(`/tasks/${taskId}`);
      setTasks(tasks.filter((t) => t.id !== taskId));
    } catch { alert("Failed to delete task"); }
  };
  const handleClear = () => { setStatusFilter("ALL"); setAssigneeFilter("ALL"); setSearchTerm(""); };

  const counts = {
    todo: tasks.filter((t) => t.status === "TODO").length,
    inProgress: tasks.filter((t) => t.status === "IN_PROGRESS").length,
    done: tasks.filter((t) => t.status === "DONE").length,
  };

  const userName = JSON.parse(localStorage.getItem("user") || "{}")?.name || "there";

  return (
    <div>
      {/* Hero Header */}
      <div className="dash-hero">
        <div className="dash-hero-inner">
          <div className="dash-top-row">
            <div>
              <div className="dash-greeting"> Have a Good day, {userName}</div>
              <h1 className="dash-title">Task Dashboard</h1>
              <p className="dash-subtitle">Tracking and managing team's work</p>
            </div>
            <button
              className="btn btn-primary"
              onClick={() => navigate("/create-task")}
              style={{ marginTop: 8 }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
              New Task
            </button>
          </div>

          {/* Stat Chips */}
          <div className="dash-stat-row">
            <div className="dash-stat">
              <div className="dash-stat-label">To Do</div>
              <div className={`dash-stat-value c-blue`}>{counts.todo}</div>
            </div>
            <div className="dash-stat">
              <div className="dash-stat-label">In Progress</div>
              <div className="dash-stat-value c-gold">{counts.inProgress}</div>
            </div>
            <div className="dash-stat">
              <div className="dash-stat-label">Completed</div>
              <div className="dash-stat-value c-green">{counts.done}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="page-body">
        {error && <div className="alert alert-error">{error}</div>}

        <div className="content-grid">
          {/* Filter Sidebar */}
          <div className="filter-panel">
            <div className="filter-panel-title">Filters</div>

            <div className="filter-group">
              <label className="filter-label">Search</label>
              <input
                type="text"
                placeholder="Search tasks..."
                className="filter-input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="filter-group">
              <label className="filter-label">Status</label>
              <select
                className="filter-select"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="ALL">All Status</option>
                <option value="TODO">To Do</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="DONE">Done</option>
              </select>
            </div>

            <div className="filter-group">
              <label className="filter-label">Assignee</label>
              <select
                className="filter-select"
                value={assigneeFilter}
                onChange={(e) => setAssigneeFilter(e.target.value)}
              >
                <option value="ALL">All Members</option>
                {users.map((u) => (
                  <option key={u.id} value={u.id}>{u.name}</option>
                ))}
              </select>
            </div>

            <button className="filter-reset" onClick={handleClear}>
              Reset Filters
            </button>
          </div>

          {/* Main Area */}
          <div>
            {loading && (
              <div className="loading-box">
                <div className="spinner spinner-dark" />
                <p>Loading tasks...</p>
              </div>
            )}

            {!loading && filteredTasks.length === 0 && (
              <div className="empty-box">
                <div className="empty-icon">📋</div>
                <p className="empty-text">
                  {tasks.length === 0 ? "No tasks yet — create one to get started!" : "No tasks match your filters."}
                </p>
              </div>
            )}

            {!loading && filteredTasks.length > 0 && (
              <div className="table-card">
                <div className="table-card-header">
                  <span className="table-count">
                    <strong>{filteredTasks.length}</strong> task{filteredTasks.length !== 1 ? "s" : ""}
                  </span>
                </div>
                <TaskTable
                  tasks={filteredTasks}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onStatusChange={handleStatusChange}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
