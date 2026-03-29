import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/Api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setApiError("");
    const newErrors = {};
    if (!email) newErrors.email = "Email is required";
    if (!password) newErrors.password = "Password is required";
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) { setLoading(false); return; }

    try {
      const res = await api.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data));
      localStorage.setItem("userRole", res.data.role);
      navigate("/dashboard");
    } catch (err) {
      setApiError(err.response?.data?.message || "Invalid credentials. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      {/* Left Panel */}
      <div className="auth-left">
        <div className="auth-brand">
          <div className="auth-brand-icon"> </div>
          <span className="auth-brand-name">TASK MANAGER </span>
        </div>
        <h1 className="auth-headline">
          Manage work,<br />
          <span>deliver results.</span>
        </h1>
        <p className="auth-tagline">
          A professional task management platform built for teams that take their work seriously.
        </p>
        <div className="auth-features">
          {[
            "Assign and track tasks in real time",
            "Role-based access for admins and users",
            "Clean overview of team workload",
            "Fast, secure, and reliable",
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
            <h2 className="auth-form-title">Welcome back</h2>
            <p className="auth-form-subtitle">Sign in to your account to continue</p>
          </div>

          {apiError && <div className="alert alert-error">{apiError}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                placeholder="you@gmail.com"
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
                placeholder="••••••••"
                className={`form-input ${errors.password ? "is-error" : ""}`}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              {errors.password && <p className="form-error-msg">{errors.password}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary btn-full"
              style={{ marginTop: 8, padding: "12px 22px" }}
            >
              {loading ? (
                <><div className="spinner" /><span>Signing in...</span></>
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          <div className="auth-divider">
            <div className="auth-divider-line" />
            <span className="auth-divider-text">or</span>
            <div className="auth-divider-line" />
          </div>

          <p className="auth-footer">
            Don't have an account?{" "}
            <Link to="/register" className="auth-form-link">Create one now</Link>
          </p>

          {/* Demo credentials */}
          <div className="auth-demo">
            <div className="auth-demo-title">Quick Access</div>
            <div className="auth-demo-cred">
              <strong>Email:</strong> Kritika1@gmail.com
            </div>
            <div className="auth-demo-cred">
              <strong>Password:</strong> Kritika123
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
