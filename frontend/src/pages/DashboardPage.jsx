import { useEffect, useState } from 'react'
import { apiRequest } from '../api/client'

function DashboardPage({ user }) {
  const [stats, setStats] = useState({
    clientsCount: 0,
    projectsCount: 0,
    todoTasksCount: 0,
    completedTasksCount: 0,
  })

  useEffect(() => {
    async function loadStats() {
      const data = await apiRequest('/dashboard')
      setStats(data)
    }
    loadStats()
  }, [])

  return (
    <main className="container py-5">
      <div className="mb-4">
        <h1 className="fw-bold">{user?.fullName}'s Dashboard</h1>
        <p className="text-muted">
          Welcome to ClientFlow. Track your clients, projects, and daily tasks here.
        </p>
      </div>

      <div className="row g-4">
        <div className="col-md-6 col-lg-3">
          <div className="card text-bg-primary shadow border-0 rounded-4 h-100">
            <div className="card-body">
              <h5 className="card-title">Clients</h5>
              <h2 className="fw-bold">{stats.clientsCount}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-6 col-lg-3">
          <div className="card text-bg-success shadow border-0 rounded-4 h-100">
            <div className="card-body">
              <h5 className="card-title">Projects</h5>
              <h2 className="fw-bold">{stats.projectsCount}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-6 col-lg-3">
          <div className="card text-bg-warning shadow border-0 rounded-4 h-100">
            <div className="card-body">
              <h5 className="card-title">Pending Tasks</h5>
              <h2 className="fw-bold">{stats.todoTasksCount}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-6 col-lg-3">
          <div className="card text-bg-dark shadow border-0 rounded-4 h-100">
            <div className="card-body">
              <h5 className="card-title">Completed Tasks</h5>
              <h2 className="fw-bold">{stats.completedTasksCount}</h2>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default DashboardPage