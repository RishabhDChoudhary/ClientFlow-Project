import { useEffect, useMemo, useState } from 'react'
import { apiRequest } from '../api/client'
import EntityForm from '../components/EntityForm'

const initialForm = { title: '', description: '', status: 'todo', dueDate: '', projectId: '' }

function TasksPage() {
  const [tasks, setTasks] = useState([])
  const [projects, setProjects] = useState([])
  const [formData, setFormData] = useState(initialForm)
  const [editingId, setEditingId] = useState(null)
  const [message, setMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  async function loadData() {
    const [tasksData, projectsData] = await Promise.all([apiRequest('/tasks'), apiRequest('/projects')])
    setTasks(tasksData)
    setProjects(projectsData)
  }

  useEffect(() => {
    loadData()
  }, [])

  const fields = useMemo(() => [
    { name: 'title', label: 'Task Title', type: 'text', required: true },
    { name: 'description', label: 'Description', type: 'textarea', required: true },
    { name: 'status', label: 'Status', type: 'select', required: true, options: [
      { value: 'todo', label: 'To Do' },
      { value: 'in-progress', label: 'In Progress' },
      { value: 'done', label: 'Done' },
    ]},
    { name: 'dueDate', label: 'Due Date', type: 'date', required: false },
    { name: 'projectId', label: 'Project', type: 'select', required: true, options: projects.map((project) => ({ value: String(project.id), label: project.title })) },
  ], [projects])

  function handleChange(event) {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setMessage('')
    setErrorMessage('')
    try {
      const payload = { ...formData, projectId: Number(formData.projectId) }
      if (editingId) {
        const data = await apiRequest(`/tasks/${editingId}`, { method: 'PUT', body: JSON.stringify(payload) })
        setMessage(data.message)
      } else {
        const data = await apiRequest('/tasks', { method: 'POST', body: JSON.stringify(payload) })
        setMessage(data.message)
      }
      setEditingId(null)
      setFormData(initialForm)
      loadData()
    } catch (error) {
      setErrorMessage(error.message || 'Unable to save task.')
    }
  }

  function handleEdit(task) {
    setEditingId(task.id)
    setFormData({
      title: task.title,
      description: task.description,
      status: task.status,
      dueDate: task.dueDate || '',
      projectId: String(task.projectId),
    })
  }

  async function handleDelete(id) {
    try {
      const data = await apiRequest(`/tasks/${id}`, { method: 'DELETE' })
      setMessage(data.message)
      if (editingId === id) {
        setEditingId(null)
        setFormData(initialForm)
      }
      loadData()
    } catch (error) {
      setErrorMessage(error.message || 'Unable to delete task.')
    }
  }

  return (
    <main className="container page two-column">
      <EntityForm title={editingId ? 'Edit Task' : 'Add Task'} fields={fields} formData={formData} onChange={handleChange} onSubmit={handleSubmit} onCancel={editingId ? () => { setEditingId(null); setFormData(initialForm) } : null} submitLabel={editingId ? 'Update Task' : 'Create Task'} />
      <section className="panel">
        <h2>Tasks</h2>
        {message ? <p className="success-text">{message}</p> : null}
        {errorMessage ? <p className="error-text">{errorMessage}</p> : null}
        <div className="card-grid">
          {tasks.map((task) => (
            <article key={task.id} className="record-card">
              <h3>{task.title}</h3>
              <p><strong>Project:</strong> {task.projectTitle}</p>
             <p>
  <strong>Status:</strong>{' '}
  <span className={`badge ${
    task.status === 'done'
      ? 'bg-success'
      : task.status === 'in-progress'
      ? 'bg-primary'
      : 'bg-warning text-dark'
  }`}>
    {task.status}
  </span>
</p>
              <p><strong>Due:</strong> {task.dueDate || 'Not set'}</p>
              <p>{task.description}</p>
              <div className="button-row">
                <button className="button secondary-button" onClick={() => handleEdit(task)}>Edit</button>
                <button className="button danger-button" onClick={() => handleDelete(task.id)}>Delete</button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default TasksPage
