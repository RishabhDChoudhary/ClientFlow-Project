import { useEffect, useMemo, useState } from 'react'
import { apiRequest } from '../api/client'
import EntityForm from '../components/EntityForm'

const initialForm = { title: '', description: '', status: 'planning', deadline: '', budget: '', clientId: '' }

function ProjectsPage() {
  const [projects, setProjects] = useState([])
  const [clients, setClients] = useState([])
  const [formData, setFormData] = useState(initialForm)
  const [editingId, setEditingId] = useState(null)
  const [message, setMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  async function loadData() {
    const [projectsData, clientsData] = await Promise.all([apiRequest('/projects'), apiRequest('/clients')])
    setProjects(projectsData)
    setClients(clientsData)
  }

  useEffect(() => {
    loadData()
  }, [])

  const fields = useMemo(() => [
    { name: 'title', label: 'Project Title', type: 'text', required: true },
    { name: 'description', label: 'Description', type: 'textarea', required: true },
    { name: 'status', label: 'Status', type: 'select', required: true, options: [
      { value: 'planning', label: 'Planning' },
      { value: 'active', label: 'Active' },
      { value: 'completed', label: 'Completed' },
    ]},
    { name: 'deadline', label: 'Deadline', type: 'date', required: false },
    { name: 'budget', label: 'Budget', type: 'number', required: true, step: '0.01' },
    { name: 'clientId', label: 'Client', type: 'select', required: true, options: clients.map((client) => ({ value: String(client.id), label: client.clientName })) },
  ], [clients])

  function handleChange(event) {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setMessage('')
    setErrorMessage('')
    try {
      const payload = { ...formData, clientId: Number(formData.clientId) }
      if (editingId) {
        const data = await apiRequest(`/projects/${editingId}`, { method: 'PUT', body: JSON.stringify(payload) })
        setMessage(data.message)
      } else {
        const data = await apiRequest('/projects', { method: 'POST', body: JSON.stringify(payload) })
        setMessage(data.message)
      }
      setEditingId(null)
      setFormData(initialForm)
      loadData()
    } catch (error) {
      setErrorMessage(error.message || 'Unable to save project.')
    }
  }

  function handleEdit(project) {
    setEditingId(project.id)
    setFormData({
      title: project.title,
      description: project.description,
      status: project.status,
      deadline: project.deadline || '',
      budget: String(project.budget),
      clientId: String(project.clientId),
    })
  }

  async function handleDelete(id) {
    try {
      const data = await apiRequest(`/projects/${id}`, { method: 'DELETE' })
      setMessage(data.message)
      if (editingId === id) {
        setEditingId(null)
        setFormData(initialForm)
      }
      loadData()
    } catch (error) {
      setErrorMessage(error.message || 'Unable to delete project.')
    }
  }

  return (
    <main className="container page two-column">
      <EntityForm title={editingId ? 'Edit Project' : 'Add Project'} fields={fields} formData={formData} onChange={handleChange} onSubmit={handleSubmit} onCancel={editingId ? () => { setEditingId(null); setFormData(initialForm) } : null} submitLabel={editingId ? 'Update Project' : 'Create Project'} />
      <section className="panel">
        <h2>Projects</h2>
        {message ? <p className="success-text">{message}</p> : null}
        {errorMessage ? <p className="error-text">{errorMessage}</p> : null}
        <div className="card-grid">
          {projects.map((project) => (
            <article key={project.id} className="record-card">
              <h3>{project.title}</h3>
              <p><strong>Client:</strong> {project.clientName}</p>
              <p>
  <strong>Status:</strong>{' '}
  <span className={`badge ${
    project.status === 'completed'
      ? 'bg-success'
      : project.status === 'active'
      ? 'bg-primary'
      : 'bg-warning text-dark'
  }`}>
    {project.status}
  </span>
</p>
              <p><strong>Budget:</strong> ₹{project.budget}</p>
              <p><strong>Deadline:</strong> {project.deadline || 'Not set'}</p>
              <p>{project.description}</p>
              <div className="button-row">
                <button className="button secondary-button" onClick={() => handleEdit(project)}>Edit</button>
                <button className="button danger-button" onClick={() => handleDelete(project.id)}>Delete</button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default ProjectsPage
