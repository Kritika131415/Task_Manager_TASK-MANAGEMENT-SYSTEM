const AVATAR_COLORS = [
  "#1649FF", "#0A8A5C", "#C8820A", "#7C3AED", "#0891B2", "#DC2626", "#D97706", "#059669",
];

function getAvatarColor(name = "") {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

function getInitials(name = "") {
  return name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
}

function formatDate(dateString) {
  if (!dateString) return "—";
  const date = new Date(dateString);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  if (date.toDateString() === today.toDateString()) {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  } else if (date.toDateString() === yesterday.toDateString()) {
    return "Yesterday";
  } else {
    return date.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: '2-digit' });
  }
}

const STATUS_MAP = {
  TODO: { label: "To Do", cls: "badge-todo" },
  IN_PROGRESS: { label: "In Progress", cls: "badge-inprogress" },
  DONE: { label: "Done", cls: "badge-done" },
};

export default function TaskTable({ tasks, onEdit, onDelete, onStatusChange }) {
  return (
    <div style={{ overflowX: "auto" }}>
      <table className="task-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Status</th>
            <th>Assigned To</th>
            <th>Created By</th>
            <th>Created On</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.length > 0 ? (
            tasks.map((task) => {
              const status = STATUS_MAP[task.status] || { label: task.status, cls: "badge-todo" };
              const assigneeName = task.assignedTo?.name || "Unassigned";
              const createdByName = task.createdBy?.name || "System";
              return (
                <tr key={task.id}>
                  <td>
                    <div className="task-title">{task.title}</div>
                    {task.description && (
                      <div className="task-desc">{task.description}</div>
                    )}
                  </td>
                  <td>
                    <select
                      value={task.status}
                      onChange={(e) => onStatusChange && onStatusChange(task.id, e.target.value)}
                      className="status-select"
                      style={{
                        padding: "5px 8px",
                        border: "1px solid var(--cloud)",
                        borderRadius: "6px",
                        fontSize: "12px",
                        fontWeight: "600",
                        cursor: "pointer",
                        backgroundColor: "var(--white)",
                      }}
                    >
                      <option value="TODO">To Do</option>
                      <option value="IN_PROGRESS">In Progress</option>
                      <option value="DONE">Done</option>
                    </select>
                  </td>
                  <td>
                    <div className="assignee-cell">
                      {assigneeName && assigneeName !== "Unassigned" ? (
                        <>
                          <div
                            className="avatar"
                            style={{ background: getAvatarColor(assigneeName) }}
                          >
                            {getInitials(assigneeName)}
                          </div>
                          <span className="assignee-name">{assigneeName}</span>
                        </>
                      ) : (
                        <span style={{ color: "var(--fog)", fontSize: 13 }}>Unassigned</span>
                      )}
                    </div>
                  </td>
                  <td style={{ color: "var(--mist)", fontSize: 13 }}>{createdByName}</td>
                  <td style={{ color: "var(--mist)", fontSize: 13 }}>{formatDate(task.createdAt)}</td>
                  <td>
                    <div className="action-group">
                      <button className="btn-edit" onClick={() => onEdit && onEdit(task.id)}>
                        Edit
                      </button>
                      <button className="btn-delete" onClick={() => onDelete && onDelete(task.id)}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan="6" style={{ textAlign: "center", padding: "40px", color: "var(--mist)" }}>
                No tasks found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
