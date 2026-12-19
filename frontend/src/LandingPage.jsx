
function LandingPage({ onGetStarted, isAuthenticated = false }) {
  return (
    <div className="landing-page">
      <nav className="landing-nav">
        <a href="#home" className="landing-logo">
          <span className="brand-mark">CT</span>
          CareerTrack
        </a>

        <div className="landing-nav-links">
          <a href="#features">Features</a>
          <a href="#how-it-works">How it works</a>
          <a href="#why-careertrack">Why CareerTrack</a>
        </div>

        <button className="landing-nav-button" onClick={onGetStarted}>
  {isAuthenticated ? "Go to Dashboard" : "Sign in"}
</button>
      </nav>

      <main>
        <section className="landing-hero" id="home">
          <div className="hero-content">
            <span className="hero-tag">
              YOUR CAREER JOURNEY STARTS HERE
            </span>

            <h1>
              Take control of your
              <span> career journey.</span>
            </h1>

            <p>
              One workspace for every job application, interview,
              opportunity and career milestone. Stay organized
              and move closer to your next opportunity.
            </p>

            <div className="hero-actions">
              <button
  className="hero-primary-button"
  onClick={onGetStarted}
>
  {isAuthenticated ? "Go to Dashboard" : "Start Tracking"} <span>→</span>
</button>

              <a href="#features" className="hero-secondary-button">
                Explore Features ↓
              </a>
            </div>

            <div className="hero-trust">
              <span>✓</span> Organize your applications
              <span>✓</span> Track your progress
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-dashboard">
              <div className="preview-top">
                <div>
                  <small>YOUR WORKSPACE</small>
                  <h3>Career Overview</h3>
                </div>
                <span className="preview-avatar">CT</span>
              </div>

              <div className="preview-stats">
                <div>
                  <small>Applications</small>
                  <strong>Track all</strong>
                </div>
                <div>
                  <small>Interviews</small>
                  <strong>Stay ready</strong>
                </div>
              </div>

              <div className="preview-progress">
                <div className="preview-progress-heading">
                  <strong>Your career progress</strong>
                  <span>Keep going!</span>
                </div>
                <div className="preview-progress-track">
                  <div />
                </div>
              </div>

              <div className="preview-task">
                <span>✦</span>
                <div>
                  <strong>Smart next actions</strong>
                  <small>Know what to do next.</small>
                </div>
              </div>
            </div>

            <div className="hero-floating-card">
              <span>✦</span>
              Every opportunity, organized.
            </div>
          </div>
        </section>

        <section className="landing-features" id="features">
          <div className="landing-section-heading">
            <span>EVERYTHING IN ONE PLACE</span>
            <h2>Your job search, made simpler.</h2>
            <p>
              Manage your application journey with tools designed
              to keep you focused and organized.
            </p>
          </div>

          <div className="landing-feature-grid">
            <article className="landing-feature-card">
              <span>▤</span>
              <h3>Application Tracking</h3>
              <p>
                Save company names, job roles, application dates
                and details in one organized workspace.
              </p>
            </article>

            <article className="landing-feature-card">
              <span>◷</span>
              <h3>Interview Management</h3>
              <p>
                Record interview schedules and monitor your
                progress through every hiring stage.
              </p>
            </article>

            <article className="landing-feature-card">
              <span>▥</span>
              <h3>Progress Analytics</h3>
              <p>
                Understand your application activity and
                interview conversion through dashboard insights.
              </p>
            </article>

            <article className="landing-feature-card">
              <span>✦</span>
              <h3>Smart Next Actions</h3>
              <p>
                See useful follow-up suggestions and upcoming
                interview actions for your applications.
              </p>
            </article>

            <article className="landing-feature-card">
              <span>⌕</span>
              <h3>Search and Filter</h3>
              <p>
                Find applications quickly and filter them
                by their current hiring status.
              </p>
            </article>

            <article className="landing-feature-card">
              <span>✓</span>
              <h3>Complete Control</h3>
              <p>
                Add, edit and delete your application records
                whenever your job search changes.
              </p>
            </article>
          </div>
        </section>

        <section className="landing-how" id="how-it-works">
          <div className="landing-section-heading">
            <span>GET STARTED IN FOUR STEPS</span>
            <h2>From application to opportunity.</h2>
          </div>

          <div className="landing-steps">
            {[
              ["01", "Create an account", "Sign up and access your personal workspace."],
              ["02", "Add applications", "Record companies and the roles you apply for."],
              ["03", "Track your journey", "Update application and interview statuses."],
              ["04", "Manage next actions", "Review progress and plan your follow-ups."],
            ].map(([number, title, description]) => (
              <article className="landing-step" key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="landing-why" id="why-careertrack">
          <div>
            <span>WHY CAREERTRACK?</span>
            <h2>Spend less time managing spreadsheets. More time preparing for opportunities.</h2>
          </div>

          <ul>
            <li>✓ Keep all your applications together.</li>
            <li>✓ Never lose track of an interview date.</li>
            <li>✓ Monitor your progress from one dashboard.</li>
            <li>✓ Organize your follow-ups and next steps.</li>
          </ul>
        </section>

        <section className="landing-cta">
          <span>YOUR NEXT OPPORTUNITY IS WAITING</span>
          <h2>Make every application count.</h2>
          <p>Start organizing your career journey with CareerTrack.</p>
          <button onClick={onGetStarted}>
  {isAuthenticated
    ? "Return to Dashboard →"
    : "Get Started — It's Free →"}
</button>
        </section>
      </main>

      <footer className="landing-footer">
        <a href="#home" className="landing-logo">
          <span className="brand-mark">CT</span>
          CareerTrack
        </a>
        <p>Organize your journey. Track your progress.</p>
        <span>© 2026 CareerTrack. All rights reserved.</span>
      </footer>
    </div>
  );
}

export default LandingPage;
