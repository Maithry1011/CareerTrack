
import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')

  const [applications, setApplications] = useState([])
  const fetchApplications = async () => {
  try {
    const response = await fetch('http://localhost:5000/api/applications')
    const data = await response.json()
    setApplications(data)
  } catch (error) {
    console.error('Error fetching applications:', error)
  }
}
useEffect(() => {
  fetchApplications()
}, []) 
  const [formData, setFormData] = useState({
    company: '',
    role: '',
    location: '',
    jobType: 'Full-time',
    date: '',
    status: 'Applied',
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }


const handleSubmit = async (e) => {
  e.preventDefault()

  try {
    const company = formData.company.trim()
    const role = formData.role.trim()
    const location = formData.location.trim()

    if (!company) {
      alert('Company name is required and cannot contain only spaces.')
      return
    }

    if (!role) {
      alert('Job role is required and cannot contain only spaces.')
      return
    }

    if (!formData.date) {
      alert('Application date is required.')
      return
    }

    const today = new Date()
    const todayDate = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate()
    )
    const applicationDate = new Date(`${formData.date}T00:00:00`)

    if (Number.isNaN(applicationDate.getTime())) {
      alert('Please enter a valid application date.')
      return
    }

    if (applicationDate > todayDate) {
      alert('Application date cannot be in the future.')
      return
    }

    const validatedFormData = {
      ...formData,
      company,
      role,
      location
    }

    const url = editingId
      ? `http://localhost:5000/api/applications/${editingId}`
      : 'http://localhost:5000/api/applications'

    const response = await fetch(url, {
      method: editingId ? 'PUT' : 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(validatedFormData)
    })

    if (!response.ok) {
      throw new Error('Failed to save application')
    }

    await fetchApplications()

    setFormData({
      company: '',
      role: '',
      location: '',
      jobType: 'Full-time',
      date: '',
      status: 'Applied'
    })

    setEditingId(null)
    setShowForm(false)

  } catch (error) {
    console.error('Error saving application:', error)
    alert('Could not save application. Please try again.')
  }
}



const handleDelete = async (id) => {
  const confirmDelete = window.confirm(
    'Are you sure you want to delete this application?'
  )

  if (!confirmDelete) return

  try {
    const response = await fetch(
      `http://localhost:5000/api/applications/${id}`,
      {
        method: 'DELETE'
      }
    )

    if (!response.ok) {
      throw new Error('Failed to delete application')
    }

    await fetchApplications()

  } catch (error) {
    console.error('Error deleting application:', error)
    alert('Could not delete application. Please try again.')
  }
}

const handleEdit = (job) => {
  setFormData({
    company: job.company,
    role: job.role,
    location: job.location || '',
    jobType: job.jobType || '',
    date: job.date,
    status: job.status
  })

  setEditingId(job._id)
  setShowForm(true)
}
const filteredApplications = applications.filter((job) => {
  const matchesSearch =
    job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.role.toLowerCase().includes(searchTerm.toLowerCase())

  const matchesStatus =
    statusFilter === 'All' || job.status === statusFilter

  return matchesSearch && matchesStatus
})
  const interviewCount = applications.filter(
    job => job.status === 'Interview'
  ).length

  const selectedCount = applications.filter(
    job => job.status === 'Selected'
  ).length

  const rejectedCount = applications.filter(
    job => job.status === 'Rejected'
  ).length

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>CareerTrack.</h2>
        <p className="menu-title">MENU</p>

        <nav>
          <a className="active">▦ Dashboard</a>
          <a>▤ My Applications</a>
          <a>▣ Interviews</a>
          <a>◷ Calendar</a>
        </nav>

        <div className="sidebar-bottom">
          <a>⚙ Settings</a>
          <a>↪ Logout</a>
        </div>
      </aside>

      <main className="main-content">
        <header>
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back! Here's your job search overview.</p>
          </div>

          <button
            className="add-button"
            onClick={() => setShowForm(true)}
          >
            + Add Application
          </button>
        </header>

        <section className="stats">
          <div className="stat-card">
            <p>Total Applications</p>
            <h2>{applications.length}</h2>
          </div>

          <div className="stat-card">
            <p>Interviews</p>
            <h2>{interviewCount}</h2>
          </div>

          <div className="stat-card">
            <p>Selected</p>
            <h2>{selectedCount}</h2>
          </div>

          <div className="stat-card">
            <p>Rejected</p>
            <h2>{rejectedCount}</h2>
          </div>
        </section>

        <section className="applications">
          <div className="section-heading">
            <h2>Recent Applications</h2>
            <button>View All</button>
          </div>
          <div className="search-container">
  <input
    type="text"
    placeholder="Search by company or job role..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
  />

  <select
    value={statusFilter}
    onChange={(e) => setStatusFilter(e.target.value)}
  >
    <option value="All">All Statuses</option>
    <option value="Applied">Applied</option>
    <option value="Under Review">Under Review</option>
    <option value="Interview">Interview</option>
    <option value="Selected">Selected</option>
    <option value="Rejected">Rejected</option>
  </select>
</div>

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Job Role</th>
                  <th>Applied Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredApplications.map((job) => (
                  <tr key={job._id}>
                    <td>{job.company}</td>
                    <td>{job.role}</td>
                    <td>{job.date}</td>
                    <td>
                      <span className={`status ${job.status.toLowerCase().replace(' ', '-')}`}>
                        {job.status}
                      </span>
                    </td>
                    <td>
                      <button
  className="edit-button"
  onClick={() => handleEdit(job)}
>
  Edit
</button>
                      <button className="delete-button"
                        onClick={() => handleDelete(job._id)}
                             >
                         Delete
                          </button>
                        </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {showForm && (
          <div className="modal-overlay">
            <div className="application-modal">
              <div className="modal-heading">
                <h2>{editingId !== null ? 'Edit Application' : 'Add New Application'}</h2>
                <button
                  className="close-button"
                  onClick={() => setShowForm(false)}
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleSubmit}>
                <label>Company Name</label>
                <input
                  type="text"
                  name="company"
                  placeholder="Enter company name"
                  value={formData.company}
                  onChange={handleChange}
                  required
                />

                <label>Job Role</label>
                <input
                  type="text"
                  name="role"
                  placeholder="Enter job role"
                  value={formData.role}
                  onChange={handleChange}
                  required
                />

                <label>Location</label>
                <input
                  type="text"
                  name="location"
                  placeholder="Enter job location"
                  value={formData.location}
                  onChange={handleChange}
                />

                <label>Job Type</label>
                <select
                  name="jobType"
                  value={formData.jobType}
                  onChange={handleChange}
                >
                  <option>Full-time</option>
                  <option>Internship</option>
                  <option>Part-time</option>
                  <option>Remote</option>
                </select>

                <label>Application Date</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                />

                <label>Application Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option>Applied</option>
                  <option>Under Review</option>
                  <option>Interview</option>
                  <option>Selected</option>
                  <option>Rejected</option>
                </select>

                <div className="form-buttons">
                  <button
                    type="button"
                    className="cancel-button"
                    onClick={() => setShowForm(false)}
                  >
                    Cancel
                  </button>

                  <button type="submit" className="save-button">
  {editingId !== null ? 'Update Application' : 'Save Application'}
</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
export default App
