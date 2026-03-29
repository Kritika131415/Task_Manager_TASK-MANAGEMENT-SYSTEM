import { useEffect, useState } from "react";
import api from "../services/Api";

const AVATAR_COLORS = ["#1649FF","#0A8A5C","#C8820A","#7C3AED","#0891B2","#DC2626","#D97706","#059669"];
function getAvatarColor(name = "") {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}
function getInitials(name = "") {
  return name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
}

export default function Users() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("ALL");

  useEffect(() => {
    api.get("/users")
      .then((res) => { setUsers(res.data || []); setLoading(false); })
      .catch((err) => { setError("Failed to load users: " + (err.response?.data?.message || "Server error")); setLoading(false); });
  }, []);

  const filtered = users.filter((u) => {
    const matchSearch = u.name.toLowerCase().includes(searchTerm.toLowerCase()) || u.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchRole = roleFilter === "ALL" || u.role === roleFilter;
    return matchSearch && matchRole;
  });

  const adminCount = users.filter((u) => u.role === "ADMIN").length;
  const userCount = users.filter((u) => u.role === "USER").length;

  return (
    <div>
      {/* Dark Header */}
      <div className="users-header">
        <div className="users-header-inner">
          <h1 className="page-title">Team Members</h1>
          <p className="page-subtitle">Manage and view all team members and their roles</p>
        </div>
      </div>

      <div className="users-body">
        {/* Stat Cards */}
        <div className="users-stats">
          <div className="stat-card">
            <div className="stat-icon blue">👥</div>
            <div>
              <div className="stat-num">{users.length}</div>
              <div className="stat-lbl">Total Members</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon gold">👑</div>
            <div>
              <div className="stat-num">{adminCount}</div>
              <div className="stat-lbl">Administrators</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon green">👤</div>
            <div>
              <div className="stat-num">{userCount}</div>
              <div className="stat-lbl">Team Members</div>
            </div>
          </div>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        {/* Filter Bar */}
        {!loading && !error && users.length > 0 && (
          <div className="users-filter-bar">
            <div>
              <label className="filter-label">Search Members</label>
              <input
                type="text"
                placeholder="Search by name or email..."
                className="filter-input"
                style={{ width: "100%" }}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div>
              <label className="filter-label">Filter by Role</label>
              <select
                className="filter-select"
                style={{ width: "100%" }}
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
              >
                <option value="ALL">All Roles</option>
                <option value="ADMIN">Administrators</option>
                <option value="USER">Team Members</option>
              </select>
            </div>
          </div>
        )}

        {/* States */}
        {loading && (
          <div className="loading-box">
            <div className="spinner spinner-dark" />
            <p>Loading team members...</p>
          </div>
        )}

        {!loading && !error && users.length === 0 && (
          <div className="empty-box">
            <div className="empty-icon">👥</div>
            <p className="empty-text">No users found in the system.</p>
          </div>
        )}

        {!loading && !error && users.length > 0 && filtered.length === 0 && (
          <div className="empty-box">
            <div className="empty-icon">🔍</div>
            <p className="empty-text">No team members match your search.</p>
          </div>
        )}

        {/* Users Grid */}
        {!loading && !error && filtered.length > 0 && (
          <>
            <div className="users-grid">
              {filtered.map((user) => (
                <div key={user.id} className="user-card">
                  <div className="user-card-top">
                    <div className="user-card-body">
                      <div
                        className="avatar avatar-lg"
                        style={{ background: getAvatarColor(user.name) }}
                      >
                        {getInitials(user.name)}
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <div className="user-card-name">{user.name}</div>
                        <div className="user-card-email">{user.email}</div>
                      </div>
                    </div>
                    <span className={`badge ${user.role === "ADMIN" ? "badge-admin" : "badge-user"}`}>
                      <span className="badge-dot" />
                      {user.role === "ADMIN" ? "Admin" : "Member"}
                    </span>
                  </div>
                  <div className="user-card-footer">
                    {user.role === "ADMIN"
                      ? "Can manage team and all tasks"
                      : "Can create and manage assigned tasks"}
                  </div>
                </div>
              ))}
            </div>

            <div className="results-summary">
              Showing <strong>{filtered.length}</strong> of <strong>{users.length}</strong> members
            </div>
          </>
        )}
      </div>
    </div>
  );
}
