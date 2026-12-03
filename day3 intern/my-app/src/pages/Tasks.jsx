import { useEffect, useState } from 'react'

function Tasks() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')

  useEffect(() => {
    async function fetchTasks() {
      try {
        const response = await fetch(
          'https://jsonplaceholder.typicode.com/todos'
        )

        if (!response.ok) {
          throw new Error('Unable to load tasks.')
        }

        const data = await response.json()
        setTasks(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchTasks()
  }, [])

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase())

    const matchesFilter =
      filter === 'All' ||
      (filter === 'Completed' && task.completed) ||
      (filter === 'Pending' && !task.completed)

    return matchesSearch && matchesFilter
  })

  return (
    <div className="tm-page">
      <header className="tm-topbar">
        <div>
          <p className="tm-eyebrow">WORKSPACE / TASKS</p>
          <h2>My Tasks</h2>
        </div>
        <div className="tm-top-avatar">MK</div>
      </header>

      <section className="tm-tasks-intro">
        <div>
          <h1>Manage your tasks</h1>
          <p>Keep track of everything you need to get done.</p>
        </div>
        <div className="tm-task-count">
          <strong>{tasks.length}</strong>
          <span>Total tasks</span>
        </div>
      </section>

      <section className="tm-panel tm-tasks-panel">
        <div className="tm-panel-heading tm-task-heading">
          <div>
            <h3>All tasks</h3>
            <p>Browse and manage your task list.</p>
          </div>
        </div>

        <div className="tm-toolbar">
          <div className="tm-search">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search tasks..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <div className="tm-filters">
            {['All', 'Pending', 'Completed'].map(option => (
              <button
                key={option}
                className={filter === option ? 'tm-filter active' : 'tm-filter'}
                onClick={() => setFilter(option)}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {loading && <p className="tm-message">Loading tasks...</p>}
        {error && <p className="tm-error">{error}</p>}

        {!loading && !error && (
          <>
            <div className="tm-table-wrapper">
              <table className="tm-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Task title</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredTasks.map(task => (
                    <tr key={task.id}>
                      <td className="tm-id">#{task.id}</td>
                      <td className="tm-title-cell">{task.title}</td>
                      <td>
                        <span className={
                          task.completed
                            ? 'tm-status completed'
                            : 'tm-status pending'
                        }>
                          <span className="tm-status-dot" />
                          {task.completed ? 'Completed' : 'Pending'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredTasks.length === 0 && (
              <div className="tm-empty">
                <span>⌕</span>
                <h3>No tasks found</h3>
                <p>Try changing your search or filter.</p>
              </div>
            )}

            <div className="tm-table-footer">
              Showing {filteredTasks.length} of {tasks.length} tasks
            </div>
          </>
        )}
      </section>
    </div>
  )
}

export default Tasks