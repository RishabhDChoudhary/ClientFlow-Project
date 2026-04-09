import { useEffect, useState } from 'react'
import { apiRequest } from '../api/client'
import EntityForm from '../components/EntityForm'

const initialForm = {
  clientName: '',
  businessName: '',
  email: '',
  phone: '',
  industry: '',
}

function ClientsPage() {
  const [clients, setClients] = useState([])
  const [formData, setFormData] = useState(initialForm)
  const [editingId, setEditingId] = useState(null)
  const [message, setMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  const fields = [
    { name: 'clientName', label: 'Client Name', type: 'text', required: true },
    { name: 'businessName', label: 'Business Name', type: 'text', required: true },
    { name: 'email', label: 'Email', type: 'email', required: true },
    { name: 'phone', label: 'Phone', type: 'text', required: true },
    { name: 'industry', label: 'Industry', type: 'text', required: true },
  ]

  async function loadClients() {
    try {
      const data = await apiRequest('/clients')
      setClients(data)
    } catch (error) {
      setErrorMessage(error.message || 'Unable to load clients.')
    }
  }

  useEffect(() => {
    loadClients()
  }, [])

  function handleChange(event) {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setMessage('')
    setErrorMessage('')

    try {
      if (editingId) {
        const data = await apiRequest(`/clients/${editingId}`, {
          method: 'PUT',
          body: JSON.stringify(formData),
        })
        setMessage(data.message)
      } else {
        const data = await apiRequest('/clients', {
          method: 'POST',
          body: JSON.stringify(formData),
        })
        setMessage(data.message)
      }

      setFormData(initialForm)
      setEditingId(null)
      loadClients()
    } catch (error) {
      setErrorMessage(error.message || 'Unable to save client.')
    }
  }

  function handleEdit(client) {
    setEditingId(client.id)
    setFormData({
      clientName: client.clientName,
      businessName: client.businessName,
      email: client.email,
      phone: client.phone,
      industry: client.industry,
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function handleDelete(id) {
    setMessage('')
    setErrorMessage('')

    try {
      const data = await apiRequest(`/clients/${id}`, {
        method: 'DELETE',
      })

      setMessage(data.message)

      if (editingId === id) {
        setEditingId(null)
        setFormData(initialForm)
      }

      loadClients()
    } catch (error) {
      setErrorMessage(error.message || 'Unable to delete client.')
    }
  }

  function handleCancelEdit() {
    setEditingId(null)
    setFormData(initialForm)
    setMessage('')
    setErrorMessage('')
  }

  return (
    <main className="container py-5">
      <div className="row g-4">
        <div className="col-lg-4">
          <div className="card shadow-sm border-0 rounded-4">
            <div className="card-body p-4">
              <h2 className="h4 fw-bold mb-3">
                {editingId ? 'Edit Client' : 'Add New Client'}
              </h2>
              <p className="text-muted mb-4">
                Store your client details in one place and manage them easily.
              </p>

              <EntityForm
                title=""
                fields={fields}
                formData={formData}
                onChange={handleChange}
                onSubmit={handleSubmit}
                onCancel={editingId ? handleCancelEdit : null}
                submitLabel={editingId ? 'Update Client' : 'Create Client'}
              />
            </div>
          </div>
        </div>

        <div className="col-lg-8">
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
            <div>
              <h1 className="h3 fw-bold mb-1">Clients</h1>
              <p className="text-muted mb-0">
                View, edit, and manage all your clients.
              </p>
            </div>
            <span className="badge bg-dark fs-6 rounded-pill px-3 py-2">
              Total: {clients.length}
            </span>
          </div>

          {message ? (
            <div className="alert alert-success rounded-4" role="alert">
              {message}
            </div>
          ) : null}

          {errorMessage ? (
            <div className="alert alert-danger rounded-4" role="alert">
              {errorMessage}
            </div>
          ) : null}

          {clients.length === 0 ? (
            <div className="card shadow-sm border-0 rounded-4">
              <div className="card-body p-4 text-center">
                <h3 className="h5 fw-bold">No clients added yet</h3>
                <p className="text-muted mb-0">
                  Add your first client using the form on the left.
                </p>
              </div>
            </div>
          ) : (
            <div className="row g-4">
              {clients.map((client) => (
                <div key={client.id} className="col-md-6">
                  <div className="card h-100 shadow-sm border-0 rounded-4">
                    <div className="card-body p-4">
                      <div className="d-flex justify-content-between align-items-start mb-3">
                        <div>
                          <h3 className="h5 fw-bold mb-1">{client.clientName}</h3>
                          <p className="text-muted mb-0">{client.businessName}</p>
                        </div>
                        <span className="badge bg-primary-subtle text-primary rounded-pill px-3 py-2">
                          {client.industry}
                        </span>
                      </div>

                      <div className="mb-3">
                        <p className="mb-2">
                          <strong>Email:</strong> {client.email}
                        </p>
                        <p className="mb-2">
                          <strong>Phone:</strong> {client.phone}
                        </p>
                        <p className="mb-0">
                          <strong>Created:</strong>{' '}
                          {new Date(client.createdAt).toLocaleDateString()}
                        </p>
                      </div>

                      <div className="d-flex gap-2 flex-wrap">
                        <button
                          className="btn btn-outline-primary rounded-pill px-3"
                          onClick={() => handleEdit(client)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-outline-danger rounded-pill px-3"
                          onClick={() => handleDelete(client.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  )
}

export default ClientsPage