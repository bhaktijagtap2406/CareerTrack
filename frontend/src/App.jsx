import LandingPage from "./LandingPage";
import { useEffect, useState } from "react";
import "./App.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const todayString = () => new Date().toISOString().split("T")[0];

const addDays = (date, days) => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
};

const dateInputValue = (date) => {
  if (!date) return "";
  return new Date(date).toISOString().split("T")[0];
};

function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user") || "null"),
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

  const [activePage, setActivePage] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showAuth, setShowAuth] = useState(false);

  const [promptInputs, setPromptInputs] = useState({});

  const [formData, setFormData] = useState({
    company: "",
    role: "",
    status: "Applied",
    salary: "",
    appliedDate: todayString(),
    followUpDate: "",
    notes: "",
  });

  const request = async (path, options = {}, accessToken = token) => {
    const response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
        ...options.headers,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Something went wrong");
    }

    return data;
  };

  const loadApplications = async (accessToken = token) => {
    try {
      setLoading(true);
      setError("");

      const data = await request("/applications", {}, accessToken);
      setApplications(data.applications || []);

      return data.applications || [];
    } catch (err) {
      setError(err.message);
      return [];
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      loadApplications(token);
    }
  }, [token]);

  const handleAuth = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      const endpoint = isRegister ? "/auth/register" : "/auth/login";

      const data = await request(
        endpoint,
        {
          method: "POST",
          body: JSON.stringify(authData),
        },
        "",
      );

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      setToken(data.token);
      setUser(data.user);
      setAuthData({ name: "", email: "", password: "" });
      setShowAuth(false);

      // Route according to the user's actual saved applications.
      const savedApplications = await loadApplications(data.token);

      if (savedApplications.length === 0) {
        setActivePage("Applications");
        setShowForm(true);
      } else {
        setActivePage("Dashboard");
        setShowForm(false);
      }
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
    setPromptInputs({});
    setShowForm(false);
    setShowAuth(false);
    setActivePage("Dashboard");
    setSidebarOpen(false);
  };

  const resetForm = () => {
    setFormData({
      company: "",
      role: "",
      status: "Applied",
      salary: "",
      appliedDate: todayString(),
      followUpDate: "",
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
      followUpDate: formData.followUpDate || null,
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
      appliedDate: dateInputValue(application.appliedDate),
      followUpDate: dateInputValue(application.followUpDate),
      notes: application.notes || "",
    });

    setEditingId(application._id);
    setShowForm(true);
  };

  const deleteApplication = async (id) => {
    if (!window.confirm("Delete this job application?")) return;

    try {
      setError("");

      await request(`/applications/${id}`, {
        method: "DELETE",
      });

      await loadApplications();
    } catch (err) {
      setError(err.message);
    }
  };

  const updateApplication = async (id, updates) => {
    try {
      setError("");

      await request(`/applications/${id}`, {
        method: "PUT",
        body: JSON.stringify(updates),
      });

      setPromptInputs((previous) => {
        const updated = { ...previous };
        delete updated[id];
        return updated;
      });

      await loadApplications();
    } catch (err) {
      setError(err.message);
    }
  };

  // A "No" response schedules the same question three days later.
  const handlePromptNo = async (application) => {
    await updateApplication(application._id, {
      nextPromptAt: addDays(new Date(), 3).toISOString(),
    });
  };

  const handleInterviewDateSave = async (application) => {
    const interviewDate = promptInputs[application._id]?.interviewDate;

    if (!interviewDate) {
      setError("Please select your interview date.");
      return;
    }

    await updateApplication(application._id, {
      status: "Interview",
      interviewDate,
      promptStage: "awaiting_result",
      nextPromptAt: addDays(new Date(interviewDate), 2).toISOString(),
    });
  };

  const handleResultSave = async (application) => {
    const outcome = promptInputs[application._id]?.outcome;

    if (!["Selected", "Rejected"].includes(outcome)) {
      setError("Please select the interview result.");
      return;
    }

    await updateApplication(application._id, {
      status: outcome,
      promptStage: "completed",
      nextPromptAt: null,
    });
  };

  const setPromptInput = (id, field, value) => {
    setPromptInputs((previous) => ({
      ...previous,
      [id]: {
        ...previous[id],
        [field]: value,
      },
    }));
  };

  const getPromptStage = (application) => {
    if (["Selected", "Rejected"].includes(application.status)) {
      return "completed";
    }

    if (application.status === "Interview") {
      return "awaiting_result";
    }

    return application.promptStage || "awaiting_interview";
  };

  const isPromptDue = (application) => {
    if (getPromptStage(application) === "completed") {
      return false;
    }

    // Existing records without a reminder date are shown immediately.
    if (!application.nextPromptAt) {
      return true;
    }

    return new Date(application.nextPromptAt) <= new Date();
  };

  const filteredApplications = applications.filter((application) => {
    const matchesSearch =
      application.company.toLowerCase().includes(search.toLowerCase()) ||
      application.role.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      filter === "All" || application.status === filter;

    return matchesSearch && matchesStatus;
  });

  const getNextAction = (application) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const followUp = application.followUpDate
      ? new Date(application.followUpDate)
      : null;

    const interview = application.interviewDate
      ? new Date(application.interviewDate)
      : null;

    if (application.status === "Selected") {
      return {
        title: "Offer received",
        detail: "Review your offer and next steps.",
        type: "success",
      };
    }

    if (application.status === "Rejected") {
      return {
        title: "Move forward",
        detail: "Focus on your next opportunity.",
        type: "neutral",
      };
    }

    if (application.status === "Interview") {
      if (interview && interview >= today) {
        return {
          title: "Prepare for interview",
          detail: `Interview scheduled for ${interview.toLocaleDateString()}.`,
          type: "warning",
        };
      }

      return {
        title: "Interview stage",
        detail: "Keep track of your interview result.",
        type: "warning",
      };
    }

    if (followUp && followUp <= today) {
      return {
        title: "Follow-up overdue",
        detail: "Contact the recruiter for an update.",
        type: "urgent",
      };
    }

    if (followUp) {
      return {
        title: "Follow-up scheduled",
        detail: `Follow up on ${followUp.toLocaleDateString()}.`,
        type: "neutral",
      };
    }

    return {
      title: "Application submitted",
      detail: "CareerTrack will remind you to check for an update.",
      type: "warning",
    };
  };

  const countByStatus = (status) =>
    applications.filter((application) => application.status === status).length;

  const progressedApplications =
    countByStatus("Interview") + countByStatus("Selected");

  const interviewConversionRate =
    applications.length === 0
      ? 0
      : Math.round((progressedApplications / applications.length) * 100);

  const duePrompts = applications.filter(isPromptDue);

  // Landing page
  if (!token && !showAuth) {
    return (
      <LandingPage
        onGetStarted={() => {
          setShowAuth(true);
          setError("");
        }}
      />
    );
  }

  // Login / registration
  if (!token && showAuth) {
    return (
      <main className="auth-page">
        <section className="auth-card">
          <button
            type="button"
            className="back-home-button"
            onClick={() => {
              setShowAuth(false);
              setError("");
            }}
          >
            ← Back to Home
          </button>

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
            <button
              type="button"
              onClick={() => {
                setIsRegister(!isRegister);
                setError("");
              }}
            >
              {isRegister ? "Sign in" : "Create account"}
            </button>
          </p>
        </section>
      </main>
    );
  }

  // Main application
  return (
    <div className="app-layout">
      {sidebarOpen && (
        <button
          type="button"
          className="sidebar-overlay"
          aria-label="Close sidebar"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-brand">
          <div className="brand-mark">CT</div>
          <span>CareerTrack</span>

          <button
            type="button"
            className="mobile-sidebar-close"
            aria-label="Close sidebar"
            onClick={() => setSidebarOpen(false)}
          >
            ×
          </button>
        </div>

        <p className="nav-heading">WORKSPACE</p>
        <button
  className={`nav-item ${activePage === "Home" ? "active" : ""}`}
  onClick={() => {
    setActivePage("Home");
    setShowForm(false);
    setSidebarOpen(false);
  }}
>
  ⌂ &nbsp; Home
</button>
        <button
          className={`nav-item ${activePage === "Dashboard" ? "active" : ""}`}
          onClick={() => {
            setActivePage("Dashboard");
            setSidebarOpen(false);
          }}
        >
          ▦ &nbsp; Dashboard
        </button>

        <button
          className={`nav-item ${activePage === "Applications" ? "active" : ""}`}
          onClick={() => {
            setActivePage("Applications");
            setSidebarOpen(false);
          }}
        >
          ▤ &nbsp; Applications
        </button>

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
          <button
            type="button"
            className="mobile-menu-button"
            aria-label="Open sidebar"
            aria-expanded={sidebarOpen}
            onClick={() => setSidebarOpen(true)}
          >
            ☰
          </button>

          <div>
            <p className="eyebrow">OVERVIEW</p>
            <h1>{activePage}</h1>
          </div>

          <div className="topbar-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={() => {
                setActivePage(
                  activePage === "Dashboard" ? "Applications" : "Dashboard",
                );
                setShowForm(false);
              }}
            >
              {activePage === "Dashboard"
                ? "View applications"
                : "View dashboard"}
            </button>

            {activePage === "Applications" && (
              <button
                className="primary-button add-button"
                onClick={() => {
                  setEditingId(null);
                  setFormData({
                    company: "",
                    role: "",
                    status: "Applied",
                    salary: "",
                    appliedDate: todayString(),
                    followUpDate: "",
                    notes: "",
                  });
                  setShowForm(true);
                }}
              >
                + Add application
              </button>
            )}
          </div>
        </header>

        {error && <div className="error-message">{error}</div>}
        {activePage === "Home" && (
  <LandingPage
    isAuthenticated={true}
    onGetStarted={() => {
      setActivePage("Dashboard");
      setSidebarOpen(false);
    }}
  />
)}
        {activePage === "Dashboard" && (
          <>
            <section className="welcome-section">
              <div>
                <h2>Your job search, in one place.</h2>
                <p>
                  Track your progress and stay on top of every opportunity.
                </p>
              </div>
              <span className="welcome-icon">↗</span>
            </section>

            <section className="stats-grid">
              {[
                {
                  label: "Total applications",
                  value: applications.length,
                  icon: "▤",
                },
                {
                  label: "Applied",
                  value: countByStatus("Applied"),
                  icon: "◷",
                },
                {
                  label: "Interviews",
                  value: countByStatus("Interview"),
                  icon: "◎",
                },
                {
                  label: "Selected",
                  value: countByStatus("Selected"),
                  icon: "✓",
                },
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

            <section className="analytics-card">
              <div>
                <span className="analytics-label">INTERVIEW CONVERSION</span>
                <h2>{interviewConversionRate}%</h2>
                <p>
                  {progressedApplications} of {applications.length} applications
                  progressed to the interview stage.
                </p>
              </div>

              <div className="analytics-progress">
                <div
                  className="analytics-progress-fill"
                  style={{ width: `${interviewConversionRate}%` }}
                />
              </div>
            </section>

            {/* Follow-up questions */}
            <section className="smart-actions-section">
              <div className="section-heading">
                <div>
                  <h2>Follow-up questions</h2>
                  <p>
                    Update your application progress. Questions appear when
                    their reminder date arrives.
                  </p>
                </div>
                <span className="smart-badge">REMINDERS</span>
              </div>

              <div className="smart-actions-grid">
                {duePrompts.length === 0 ? (
                  <p>
                    No follow-up questions are due right now. Your reminders
                    will appear here when scheduled.
                  </p>
                ) : (
                  duePrompts.map((application) => {
                    const stage = getPromptStage(application);
                    const input = promptInputs[application._id] || {};

                    return (
                      <article
                        className="smart-action-card warning"
                        key={application._id}
                      >
                        <div className="smart-action-top">
                          <strong>{application.company}</strong>
                          <span>{application.status}</span>
                        </div>

                        <small>{application.role}</small>

                        {stage === "awaiting_interview" && (
                          <>
                            <h3>Have you received an interview call?</h3>
                            <p>
                              You applied to {application.company}. Have they
                              contacted you for an interview?
                            </p>

                            <div className="form-actions">
                              <button
                                type="button"
                                className="secondary-button"
                                onClick={() => handlePromptNo(application)}
                              >
                                No, not yet
                              </button>

                              <button
                                type="button"
                                className="primary-button"
                                onClick={() =>
                                  setPromptInput(
                                    application._id,
                                    "showInterviewDate",
                                    true,
                                  )
                                }
                              >
                                Yes
                              </button>
                            </div>

                            {input.showInterviewDate && (
                              <div className="prompt-input-area">
                                <label>
                                  When is your interview?
                                  <input
                                    type="date"
                                    min={todayString()}
                                    value={input.interviewDate || ""}
                                    onChange={(e) =>
                                      setPromptInput(
                                        application._id,
                                        "interviewDate",
                                        e.target.value,
                                      )
                                    }
                                  />
                                </label>

                                <button
                                  type="button"
                                  className="primary-button"
                                  onClick={() =>
                                    handleInterviewDateSave(application)
                                  }
                                >
                                  Save interview date
                                </button>
                              </div>
                            )}
                          </>
                        )}

                        {stage === "awaiting_result" && (
                          <>
                            <h3>Have you received your interview result?</h3>
                            <p>
                              Has {application.company} informed you about the
                              outcome of your interview?
                            </p>

                            <div className="form-actions">
                              <button
                                type="button"
                                className="secondary-button"
                                onClick={() => handlePromptNo(application)}
                              >
                                No, still waiting
                              </button>

                              <button
                                type="button"
                                className="primary-button"
                                onClick={() =>
                                  setPromptInput(
                                    application._id,
                                    "showOutcome",
                                    true,
                                  )
                                }
                              >
                                Yes
                              </button>
                            </div>

                            {input.showOutcome && (
                              <div className="prompt-input-area">
                                <label>
                                  What was the result?
                                  <select
                                    value={input.outcome || ""}
                                    onChange={(e) =>
                                      setPromptInput(
                                        application._id,
                                        "outcome",
                                        e.target.value,
                                      )
                                    }
                                  >
                                    <option value="">Select result</option>
                                    <option value="Selected">Selected</option>
                                    <option value="Rejected">Rejected</option>
                                  </select>
                                </label>

                                <button
                                  type="button"
                                  className="primary-button"
                                  onClick={() => handleResultSave(application)}
                                >
                                  Save result
                                </button>
                              </div>
                            )}
                          </>
                        )}
                      </article>
                    );
                  })
                )}
              </div>
            </section>

            {/* Smart next actions */}
            <section className="smart-actions-section">
              <div className="section-heading">
                <div>
                  <h2>Application overview</h2>
                  <p>See what needs your attention.</p>
                </div>
              </div>

              <div className="smart-actions-grid">
                {applications.length === 0 ? (
                  <p>
                    No applications yet. Add your first opportunity to get
                    started.
                  </p>
                ) : (
                  applications.map((application) => {
                    const action = getNextAction(application);

                    return (
                      <article
                        className={`smart-action-card ${action.type}`}
                        key={application._id}
                      >
                        <div className="smart-action-top">
                          <strong>{application.company}</strong>
                          <span>{application.status}</span>
                        </div>

                        <h3>{action.title}</h3>
                        <p>{action.detail}</p>
                        <small>{application.role}</small>
                      </article>
                    );
                  })
                )}
              </div>
            </section>
          </>
        )}

        {activePage === "Applications" && (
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

              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                {["All", "Applied", "Interview", "Selected", "Rejected"].map(
                  (status) => (
                    <option key={status}>{status}</option>
                  ),
                )}
              </select>
            </div>

            {showForm && (
              <form
                className="application-form"
                onSubmit={handleSaveApplication}
              >
                <h3>
                  {editingId ? "Edit application" : "Add new application"}
                </h3>

                <div className="form-grid">
                  <label>
                    Company *
                    <input
                      required
                      value={formData.company}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          company: e.target.value,
                        })
                      }
                    />
                  </label>

                  <label>
                    Job role *
                    <input
                      required
                      value={formData.role}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          role: e.target.value,
                        })
                      }
                    />
                  </label>

                  <label>
                    Status
                    <select
                      value={formData.status}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          status: e.target.value,
                        })
                      }
                    >
                      {["Applied", "Interview", "Selected", "Rejected"].map(
                        (status) => (
                          <option key={status}>{status}</option>
                        ),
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
                        setFormData({
                          ...formData,
                          salary: e.target.value,
                        })
                      }
                    />
                  </label>

                  <label>
                    Applied date
                    <input
                      type="date"
                      value={formData.appliedDate}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          appliedDate: e.target.value,
                        })
                      }
                    />
                  </label>

                  <label>
                    Follow-up date (optional)
                    <input
                      type="date"
                      value={formData.followUpDate}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          followUpDate: e.target.value,
                        })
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
                      setFormData({
                        ...formData,
                        notes: e.target.value,
                      })
                    }
                  />
                </label>

                <div className="form-actions">
                  <button
                    type="button"
                    className="secondary-button"
                    onClick={resetForm}
                  >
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
                          <span
                            className={`status ${application.status.toLowerCase()}`}
                          >
                            {application.status}
                          </span>
                        </td>

                        <td>
                          {application.appliedDate
                            ? new Date(
                                application.appliedDate,
                              ).toLocaleDateString()
                            : "—"}
                        </td>

                        <td>
                          {application.salary != null
                            ? Number(application.salary).toLocaleString()
                            : "—"}
                        </td>

                        <td className="actions">
                          <button
                            onClick={() => editApplication(application)}
                          >
                            Edit
                          </button>

                          <button
                            className="delete-action"
                            onClick={() =>
                              deleteApplication(application._id)
                            }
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
        )}
      </main>
    </div>
  );
}

export default App;