
import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "http://localhost:5000/api";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user") || "null")
  );
  const [isRegister, setIsRegister] = useState(false);
  const [authData, setAuthData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [formData, setFormData] = useState({
    company: "",
    role: "",
    status: "Applied",
    salary: "",
    appliedDate: new Date().toISOString().split("T")[0],
    interviewDate: "",
    notes: "",
  });

  const request = async (path, options = {}) => {
    const response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Something went wrong");
    }

    return data;
  };

  const loadApplications = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await request("/applications");
      setApplications(data.applications || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) loadApplications();
  }, [token]);

  const handleAuth = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      const endpoint = isRegister ? "/auth/register" : "/auth/login";

      const data = await request(endpoint, {
        method: "POST",
        body: JSON.stringify(authData),
      });

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      setToken(data.token);
      setUser(data.user);
      setAuthData({ name: "", email: "", password: "" });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken("");
    setUser(null);
    setApplications([]);
  };

  const resetForm = () => {
    setFormData({
      company: "",
      role: "",
      status: "Applied",
      salary: "",
      appliedDate: new Date().toISOString().split("T")[0],
      interviewDate: "",
      notes: "",
    });
    setEditingId(null);
    setShowForm(false);
  };

  const handleSaveApplication = async (e) => {
    e.preventDefault();
    setError("");

    const payload = {
      ...formData,
      salary: formData.salary === "" ? null : Number(formData.salary),
      interviewDate: formData.interviewDate || null,
    };

    try {
      setLoading(true);

      if (editingId) {
        await request(`/applications/${editingId}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
      } else {
        await request("/applications", {
          method: "POST",
          body: JSON.stringify(payload),
        });
      }

      resetForm();
      await loadApplications();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const editApplication = (application) => {
    setFormData({
      company: application.company,
      role: application.role,
      status: application.status,
      salary: application.salary ?? "",
      appliedDate: application.appliedDate
        ? new Date(application.appliedDate).toISOString().split("T")[0]
        : "",
      interviewDate: application.interviewDate
        ? new Date(application.interviewDate).toISOString().split("T")[0]
        : "",
      notes: application.notes || "",
    });

    setEditingId(application._id);
    setShowForm(true);
  };

  const deleteApplication = async (id) => {
    if (!window.confirm("Delete this job application?")) return;

    try {
      setError("");
      await request(`/applications/${id}`, { method: "DELETE" });
      await loadApplications();
    } catch (err) {
      setError(err.message);
    }
  };

  const filteredApplications = applications.filter((application) => {
    const matchesSearch =
      application.company.toLowerCase().includes(search.toLowerCase()) ||
      application.role.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      filter === "All" || application.status === filter;

    return matchesSearch && matchesStatus;
  });

  const countByStatus = (status) =>
    applications.filter((application) => application.status === status).length;

  if (!token) {
    return (
      <main className="auth-page">
        <section className="auth-card">
          <div className="brand-mark">CT</div>
          <h1>CareerTrack</h1>
          <p className="subtitle">
            Keep your job search organized. Track every opportunity.
          </p>

          <h2>{isRegister ? "Create your account" : "Welcome back"}</h2>

          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleAuth}>
            {isRegister && (
              <label>
                Full name
                <input
                  required
                  value={authData.name}
                  onChange={(e) =>
                    setAuthData({ ...authData, name: e.target.value })
                  }
                  placeholder="Your name"
                />
              </label>
            )}

            <label>
              Email address
              <input
                type="email"
                required
                value={authData.email}
                onChange={(e) =>
                  setAuthData({ ...authData, email: e.target.value })
                }
                placeholder="you@example.com"
              />
            </label>

            <label>
              Password
              <input
                type="password"
                required
                minLength={8}
                value={authData.password}
                onChange={(e) =>
                  setAuthData({ ...authData, password: e.target.value })
                }
                placeholder="At least 8 characters"
              />
            </label>

            <button className="primary-button" disabled={loading}>
              {loading
                ? "Please wait..."
                : isRegister
                  ? "Create account"
                  : "Sign in"}
            </button>
          </form>

          <p className="switch-auth">
            {isRegister ? "Already registered?" : "New to CareerTrack?"}
            <button onClick={() => {
              setIsRegister(!isRegister);
              setError("");
            }}>
              {isRegister ? "Sign in" : "Create account"}
            </button>
          </p>
        </section>
      </main>
    );
  }

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-mark">CT</div>
          <span>CareerTrack</span>
        </div>

        <p className="nav-heading">WORKSPACE</p>
        <div className="nav-item active">▦ &nbsp; Dashboard</div>
        <div className="nav-item">▤ &nbsp; Applications</div>

        <div className="sidebar-bottom">
          <div className="user-info">
            <div className="avatar">
              {(user?.name || "U").charAt(0).toUpperCase()}
            </div>
            <div>
              <strong>{user?.name || "User"}</strong>
              <small>{user?.email || ""}</small>
            </div>
          </div>
          <button className="logout-button" onClick={logout}>
            Sign out
          </button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="eyebrow">OVERVIEW</p>
            <h1>Dashboard</h1>
          </div>
          <button
            className="primary-button add-button"
            onClick={() => {
              setEditingId(null);
              setShowForm(true);
            }}
          >
            + Add application
          </button>
        </header>

        {error && <div className="error-message">{error}</div>}

        <section className="welcome-section">
          <div>
            <h2>Your job search, in one place.</h2>
            <p>Track your progress and stay on top of every opportunity.</p>
          </div>
          <span className="welcome-icon">↗</span>
        </section>

        <section className="stats-grid">
          {[
            { label: "Total applications", value: applications.length, icon: "▤" },
            { label: "Applied", value: countByStatus("Applied"), icon: "◷" },
            { label: "Interviews", value: countByStatus("Interview"), icon: "◉" },
            { label: "Selected", value: countByStatus("Selected"), icon: "✓" },
          ].map((stat) => (
            <article className="stat-card" key={stat.label}>
              <div className="stat-top">
                <span>{stat.label}</span>
                <span className="stat-icon">{stat.icon}</span>
              </div>
              <strong>{stat.value}</strong>
            </article>
          ))}
        </section>

        <section className="applications-section">
          <div className="section-heading">
            <div>
              <h2>Job applications</h2>
              <p>Manage and monitor your opportunities.</p>
            </div>
            <span className="result-count">
              {filteredApplications.length} records
            </span>
          </div>

          <div className="toolbar">
            <input
              className="search-input"
              placeholder="Search company or role..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select value={filter} onChange={(e) => setFilter(e.target.value)}>
              {["All", "Applied", "Interview", "Selected", "Rejected"].map(
                (status) => (
                  <option key={status}>{status}</option>
                )
              )}
            </select>
          </div>

          {showForm && (
            <form className="application-form" onSubmit={handleSaveApplication}>
              <h3>{editingId ? "Edit application" : "Add new application"}</h3>

              <div className="form-grid">
                <label>
                  Company *
                  <input
                    required
                    value={formData.company}
                    onChange={(e) =>
                      setFormData({ ...formData, company: e.target.value })
                    }
                  />
                </label>

                <label>
                  Job role *
                  <input
                    required
                    value={formData.role}
                    onChange={(e) =>
                      setFormData({ ...formData, role: e.target.value })
                    }
                  />
                </label>

                <label>
                  Status
                  <select
                    value={formData.status}
                    onChange={(e) =>
                      setFormData({ ...formData, status: e.target.value })
                    }
                  >
                    {["Applied", "Interview", "Selected", "Rejected"].map(
                      (status) => <option key={status}>{status}</option>
                    )}
                  </select>
                </label>

                <label>
                  Salary (optional)
                  <input
                    type="number"
                    min="0"
                    value={formData.salary}
                    onChange={(e) =>
                      setFormData({ ...formData, salary: e.target.value })
                    }
                  />
                </label>

                <label>
                  Applied date
                  <input
                    type="date"
                    value={formData.appliedDate}
                    onChange={(e) =>
                      setFormData({ ...formData, appliedDate: e.target.value })
                    }
                  />
                </label>

                <label>
                  Interview date
                  <input
                    type="date"
                    value={formData.interviewDate}
                    onChange={(e) =>
                      setFormData({ ...formData, interviewDate: e.target.value })
                    }
                  />
                </label>
              </div>

              <label>
                Notes
                <textarea
                  maxLength={1000}
                  value={formData.notes}
                  onChange={(e) =>
                    setFormData({ ...formData, notes: e.target.value })
                  }
                />
              </label>

              <div className="form-actions">
                <button type="button" className="secondary-button" onClick={resetForm}>
                  Cancel
                </button>
                <button className="primary-button" disabled={loading}>
                  {loading ? "Saving..." : "Save application"}
                </button>
              </div>
            </form>
          )}

          {loading && applications.length === 0 ? (
            <p className="empty-state">Loading applications...</p>
          ) : filteredApplications.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">▤</div>
              <h3>No applications found</h3>
              <p>Add an application or change your search filters.</p>
            </div>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>COMPANY / ROLE</th>
                    <th>STATUS</th>
                    <th>APPLIED DATE</th>
                    <th>SALARY</th>
                    <th>ACTIONS</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredApplications.map((application) => (
                    <tr key={application._id}>
                      <td>
                        <strong>{application.company}</strong>
                        <small>{application.role}</small>
                      </td>
                      <td>
                        <span className={`status ${application.status.toLowerCase()}`}>
                          {application.status}
                        </span>
                      </td>
                      <td>
                        {application.appliedDate
                          ? new Date(application.appliedDate).toLocaleDateString()
                          : "—"}
                      </td>
                      <td>
                        {application.salary != null
                          ? Number(application.salary).toLocaleString()
                          : "—"}
                      </td>
                      <td className="actions">
                        <button onClick={() => editApplication(application)}>
                          Edit
                        </button>
                        <button
                          className="delete-action"
                          onClick={() => deleteApplication(application._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
