import { Link, NavLink } from 'react-router-dom'

function Navbar({ isAuthenticated, user, onSignOut }) {
  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm border-bottom">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">ClientFlow</Link>

        <div className="collapse navbar-collapse show">
          <div className="navbar-nav ms-auto align-items-lg-center gap-2">
            <NavLink className="nav-link" to="/">Home</NavLink>

            {isAuthenticated ? (
              <>
                <NavLink className="nav-link" to="/dashboard">Dashboard</NavLink>
                <NavLink className="nav-link" to="/clients">Clients</NavLink>
                <NavLink className="nav-link" to="/projects">Projects</NavLink>
                <NavLink className="nav-link" to="/tasks">Tasks</NavLink>
                <span className="text-muted ms-2">Hi, {user?.fullName}</span>
                <button className="btn btn-outline-danger rounded-pill ms-2" onClick={onSignOut}>
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <NavLink className="nav-link" to="/signin">Sign In</NavLink>
                <NavLink className="btn btn-primary rounded-pill px-3" to="/signup">Sign Up</NavLink>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar