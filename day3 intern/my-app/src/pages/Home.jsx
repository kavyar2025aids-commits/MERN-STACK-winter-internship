import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function Home() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function getTasks() {
      try {
        const response = await fetch(
          'https://jsonplaceholder.typicode.com/todos'
        )
        const data = await response.json()
        setTasks(data)
      } catch (error) {
        console.error('Error fetching tasks:', error)
      } finally {
        setLoading(false)
      }
    }

    getTasks()
  }, [])

  const completed = tasks.filter(task => task.completed).length
  const pending = tasks.length - completed
  const progress = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0

  return (
    <div className="tm-page">
      <header className="tm-topbar">
        <div>
          <p className="tm-eyebrow">OVERVIEW</p>
          <h2>Dashboard</h2>
        </div>
        <div className="tm-top-avatar">MK</div>
      </header>

      <section className="tm-welcome">
        <div>
          <p className="tm-welcome-label">YOUR PERSONAL WORKSPACE</p>
          <h1>Good morning! 👋</h1>
          <p>Stay focused, stay organized, and get things done.</p>
          <Link to="/workspace/tasks" className="tm-primary-btn">
            View my tasks →
          </Link>
        </div>
        <div className="tm-welcome-decoration">✦</div>
      </section>

      <section className="tm-section">
        <div className="tm-section-heading">
          <div>
            <h2>Your activity</h2>
            <p>Here's how your tasks are going.</p>
          </div>
        </div>

        <div className="tm-stats-grid">
          <div className="tm-stat-card">
            <div className="tm-stat-icon purple">▤</div>
            <p>Total tasks</p>
            <h2>{loading ? '...' : tasks.length}</h2>
            <small>Tasks in your workspace</small>
          </div>

          <div className="tm-stat-card">
            <div className="tm-stat-icon green">✓</div>
            <p>Completed</p>
            <h2>{loading ? '...' : completed}</h2>
            <small>Tasks you've finished</small>
          </div>

          <div className="tm-stat-card">
            <div className="tm-stat-icon orange">◷</div>
            <p>Pending</p>
            <h2>{loading ? '...' : pending}</h2>
            <small>Tasks left to complete</small>
          </div>
        </div>
      </section>

      <section className="tm-bottom-grid">
        <div className="tm-panel tm-progress-panel">
          <h3>Overall progress</h3>
          <p>Your task completion summary</p>

          <div className="tm-progress-number">
            <strong>{loading ? '...' : `${progress}%`}</strong>
            <span>completed</span>
          </div>

          <div className="tm-progress-track">
            <div
              className="tm-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="tm-progress-footer">
            <span>Completed: {loading ? '...' : completed}</span>
            <span>Remaining: {loading ? '...' : pending}</span>
          </div>
        </div>

        <div className="tm-panel tm-recent-panel">
          <div className="tm-panel-heading">
            <div>
              <h3>Recent tasks</h3>
              <p>A quick look at your tasks</p>
            </div>
            <Link to="/workspace/tasks">View all →</Link>
          </div>

          {loading ? (
            <p>Loading tasks...</p>
          ) : (
            tasks.slice(0, 4).map(task => (
              <div className="tm-recent-task" key={task.id}>
                <span className={task.completed ? 'tm-check done' : 'tm-check'}>
                  {task.completed ? '✓' : ''}
                </span>
                <span className="tm-recent-title">{task.title}</span>
                <span className={task.completed ? 'tm-mini-status done' : 'tm-mini-status pending'}>
                  {task.completed ? 'Done' : 'Pending'}
                </span>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  )
}

export default Home