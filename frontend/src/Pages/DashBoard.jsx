import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAPI } from "../API/Client.js";
import "../CSSfiles/dashBoard.css";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    async function loadTasks() {
      try {
        const data = await getAPI("/tasks");
        setTasks(data);
      } catch (err) {
        setError("Couldn't load your tasks. Try refreshing.");
      } finally {
        setLoading(false);
      }
    }
    loadTasks();
  }, []);

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <div className="brand">StudyFlow</div>
        <button className="new-task-button" onClick={() => navigate("/NewTasks")}>
          + New Task
        </button>
      </header>

      <main className="dashboard-main">
        <h1 className="dashboard-title">Your Tasks</h1>

        {loading && <p>Loading...</p>}
        {error && <p className="error-text">{error}</p>}

        {!loading && !error && tasks.length === 0 && (
          <p className="empty-state">No tasks yet — create your first one to get started.</p>
        )}

        <div className="task-grid">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="task-card"
              onClick={() => navigate(`/tasks/${task.id}`)}
            >
              <span className={`mode-badge mode-${task.mode.toLowerCase()}`}>
                {task.mode}
              </span>
              <h3>{task.title}</h3>
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${(task.completedTopics / task.totalTopics) * 100}%` }}
                />
              </div>
              <p className="progress-text">
                {task.completedTopics}/{task.totalTopics} topics complete
              </p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default Dashboard;