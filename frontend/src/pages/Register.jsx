import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/Api";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setApiError("");
    const newErrors = {};

    if (!name) newErrors.name = "Full name is required";
    if (!email) newErrors.email = "Email is required";
    if (!password) newErrors.password = "Password is required";
    if (password && password.length < 6) newErrors.password = "Minimum 6 characters required";

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      setLoading(false);
      return;
    }

    try {
      await api.post("/auth/register", { name, email, password });
      setSuccess(true);
      setTimeout(() => navigate("/"), 2000);
    } catch (err) {
      const message = err.response?.data?.message || "Registration failed. Please try again.";
      setApiError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      {/* Left Panel */}
      <div className="auth-left">
        <div className="auth-brand">
          <div className="auth-brand-icon">✓</div>
          <span className="auth-brand-name">Task Manager</span>
        </div>
        <h1 className="auth-headline">
          Join your<br />
          <span>team today.</span>
        </h1>
        <p className="auth-tagline">
          Create your account and start collaborating with your team on what matters most.
        </p>
        <div className="auth-features">
          {[
            "Get tasks assigned and track progress",
            "Collaborate with admins and teammates",
            "Stay on top of deadlines and priorities",
            "Secure login and role-based access",
          ].map((f) => (
            <div key={f} className="auth-feature">
              <div className="auth-feature-dot" />
              {f}
            </div>
          ))}
        </div>
      </div>

      {/* Right Panel */}
      <div className="auth-right">
        <div style={{ maxWidth: 400, width: "100%" }}>
          <div className="auth-form-header">
            <h2 className="auth-form-title">Create account</h2>
            <p className="auth-form-subtitle">Fill in your details to get started</p>
          </div>

          {success && <div className="alert alert-success"> Account created! Redirecting to login...</div>}
          {apiError && <div className="alert alert-error">{apiError}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                placeholder="Jane Smith"
                className={`form-input ${errors.name ? "is-error" : ""}`}
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              {errors.name && <p className="form-error-msg">{errors.name}</p>}
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                placeholder="jane@company.com"
                className={`form-input ${errors.email ? "is-error" : ""}`}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              {errors.email && <p className="form-error-msg">{errors.email}</p>}
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <input
                type="password"
                placeholder="Min. 6 characters"
                className={`form-input ${errors.password ? "is-error" : ""}`}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              {errors.password && <p className="form-error-msg">{errors.password}</p>}
            </div>

            <button
              type="submit"
              disabled={loading || success}
              className="btn btn-primary btn-full"
              style={{ marginTop: 8, padding: "12px 22px" }}
            >
              {loading ? (
                <><div className="spinner" /><span>Creating account...</span></>
              ) : success ? (
                " Account Created!"
              ) : (
                "Create Account"
              )}
            </button>
          </form>

          <div className="auth-divider">
            <div className="auth-divider-line" />
            <span className="auth-divider-text">or</span>
            <div className="auth-divider-line" />
          </div>

          <p className="auth-footer">
            Already have an account?{" "}
            <Link to="/" className="auth-form-link">Sign in here</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
