import { useMemo, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import Chatbot from './components/Chatbot'
import HomePage from './pages/HomePage'
import AuthPage from './pages/AuthPage'
import DashboardPage from './pages/DashboardPage'
import ClientsPage from './pages/ClientsPage'
import ProjectsPage from './pages/ProjectsPage'
import TasksPage from './pages/TasksPage'

function App() {
  const [token, setToken] = useState(localStorage.getItem('clientflow_token'))
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('clientflow_user')
    return stored ? JSON.parse(stored) : null
  })

  const isAuthenticated = useMemo(() => Boolean(token), [token])

  function handleAuthSuccess(data) {
    localStorage.setItem('clientflow_token', data.accessToken)
    localStorage.setItem('clientflow_user', JSON.stringify(data.user))
    setToken(data.accessToken)
    setUser(data.user)
  }

  function handleSignOut() {
    localStorage.removeItem('clientflow_token')
    localStorage.removeItem('clientflow_user')
    setToken('')
    setUser(null)
  }

  return (
    <>
      <Navbar
        isAuthenticated={isAuthenticated}
        user={user}
        onSignOut={handleSignOut}
      />

      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route
          path="/signup"
          element={
            isAuthenticated ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <AuthPage mode="signup" onAuthSuccess={handleAuthSuccess} />
            )
          }
        />

        <Route
          path="/signin"
          element={
            isAuthenticated ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <AuthPage mode="signin" onAuthSuccess={handleAuthSuccess} />
            )
          }
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <DashboardPage user={user} />
            </ProtectedRoute>
          }
        />

        <Route
          path="/clients"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <ClientsPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/projects"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <ProjectsPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/tasks"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <TasksPage />
            </ProtectedRoute>
          }
        />
      </Routes>

      {isAuthenticated ? <Chatbot /> : null}
    </>
  )
}

export default App