import { Link } from 'react-router-dom'

function HomePage() {
  return (
    <main className="container py-5">
      <section className="row align-items-center g-4 mb-5">
        <div className="col-lg-6">
          <p className="text-uppercase fw-bold text-success mb-2">Business-ready platform</p>
          <h1 className="display-5 fw-bold mb-3">
            Manage clients, projects, and tasks in one place
          </h1>
          <p className="lead text-muted mb-4">
            ClientFlow helps freelancers, agencies, and consultants organize work,
            track project progress, and manage clients from one secure dashboard.
          </p>

          <div className="d-flex gap-3 flex-wrap">
            <Link to="/signup" className="btn btn-primary btn-lg rounded-pill px-4">
              Get Started
            </Link>
            <Link to="/signin" className="btn btn-outline-dark btn-lg rounded-pill px-4">
              Sign In
            </Link>
          </div>
        </div>

        <div className="col-lg-6">
          <img
            src="https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=1000&q=80"
            alt="Business dashboard workspace"
            className="img-fluid rounded-4 shadow"
          />
        </div>
      </section>

      <section className="row g-4">
        <div className="col-md-4">
          <div className="card h-100 shadow-sm border-0 rounded-4">
            <div className="card-body">
              <h4 className="card-title">Client Management</h4>
              <p className="card-text text-muted">
                Store client contact details, business names, and industries in one place.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100 shadow-sm border-0 rounded-4">
            <div className="card-body">
              <h4 className="card-title">Project Tracking</h4>
              <p className="card-text text-muted">
                Track active, planned, and completed projects with deadlines and budgets.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100 shadow-sm border-0 rounded-4">
            <div className="card-body">
              <h4 className="card-title">Task Workflow</h4>
              <p className="card-text text-muted">
                Manage day-to-day tasks and stay on top of deadlines with a clean workflow.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default HomePage