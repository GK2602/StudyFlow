import { useState } from "react";
import "./NewTasks.css";

function NewTasks({ onClose }) {

  const [taskForm, setTaskForm] = useState({
    title: "",
    description: "",
    preparationDays: "",
    targetDate: "",
    priority: "MEDIUM"
  });
 
  const handleChange = (e) => {
    const { name, value } = e.target;

    setTaskForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Task:", taskForm);

    // Later:
    // POST /api/tasks

    onClose();
  };

  return (
    <div className="new-task-overlay" onClick={onClose}>

      <div
        className="new-task-modal"
        onClick={(e) => e.stopPropagation()}
      >

        <div className="new-task-header">
          <div>
            <h2>Create New Task</h2>
            <p>What are you preparing for?</p>
          </div>

          <button
            className="new-task-close"
            onClick={onClose}
          >
            ×
          </button>
        </div>


        <form onSubmit={handleSubmit}>

          {/* Title */}
          <div className="form-field">

            <label htmlFor="title">
              Task Title
            </label>

            <input
              id="title"
              name="title"
              type="text"
              placeholder="Enter Task"
              value={taskForm.title}
              onChange={handleChange}
              required
            />

          </div>


          {/* Description */}
          <div className="form-field">

            <label htmlFor="description">
              Description
            </label>

            <textarea
              id="description"
              name="description"
              placeholder="What do you want to prepare?"
              value={taskForm.description}
              onChange={handleChange}
              rows="3"
            />

          </div>


          {/* Preparation Days */}
          <div className="form-field">

            <label htmlFor="preparationDays">
              Preparation Time
            </label>

            <div className="input-with-unit">

              <input
                id="preparationDays"
                name="preparationDays"
                type="number"
                min="1"
                placeholder="15"
                value={taskForm.preparationDays}
                onChange={handleChange}
                required
              />

              <span>days</span>

            </div>

          </div>


          {/* Target Date */}
          <div className="form-field">

            <label htmlFor="targetDate">
              Target Date
            </label>

            <input
              id="targetDate"
              name="targetDate"
              type="date"
              value={taskForm.targetDate}
              onChange={handleChange}
            />

          </div>


          {/* Priority */}
          <div className="form-field">

            <label>
              Priority
            </label>

            <div className="priority-options">

              {["LOW", "MEDIUM", "HIGH"].map((priority) => (

                <button
                  key={priority}
                  type="button"
                  className={`priority-option ${
                    taskForm.priority === priority
                      ? "selected"
                      : ""
                  }`}
                  onClick={() =>
                    setTaskForm((prev) => ({
                      ...prev,
                      priority
                    }))
                  }
                >
                  {priority.charAt(0) +
                    priority.slice(1).toLowerCase()}
                </button>

              ))}

            </div>

          </div>


          {/* Actions */}
          <div className="new-task-actions">

            <button
              type="button"
              className="cancel-button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="create-task-button"
            >
              Create Task
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default NewTasks;