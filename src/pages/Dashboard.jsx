import { useContext, useMemo, useState } from "react";
import {
  Card,
  CardContent,
  Button,
  Box,
  Typography,
  Chip,
  LinearProgress,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { AppContext } from "../context/AppContext";
import "./Dashboard.css";

const Dashboard = () => {
  const { state, dispatch } = useContext(AppContext); // Context usage
  const [filterType, setFilterType] = useState("all");

  // Memoized calculations - prevents unnecessary recalculations
  const taskStats = useMemo(() => {
    const total = state.tasks.length;
    const completed = Math.floor(total * 0.6); // Simulating completion
    const pending = total - completed;
    const completionRate = total > 0 ? ((completed / total) * 100).toFixed(1) : 0;

    return {
      total,
      completed,
      pending,
      completionRate,
    };
  }, [state.tasks]); // Dependency on tasks

  // Memoized filtered tasks
  const filteredTasks = useMemo(() => {
    if (filterType === "completed") {
      return state.tasks.slice(0, Math.floor(state.tasks.length * 0.6));
    } else if (filterType === "pending") {
      return state.tasks.slice(Math.floor(state.tasks.length * 0.6));
    }
    return state.tasks;
  }, [state.tasks, filterType]); // Recalculates only when dependencies change

  // Memoized activity summary
  const activitySummary = useMemo(() => {
    return {
      theme: state.theme,
      lastActivity: state.tasks.length > 0 ? state.tasks[state.tasks.length - 1] : "No activity yet",
      createdToday: Math.floor(Math.random() * state.tasks.length) + 1,
    };
  }, [state]);

  const handleAddRandomTask = () => {
    const tasks = [
      "Review code quality",
      "Update documentation",
      "Fix bug in components",
      "Optimize performance",
      "Add unit tests",
    ];
    const randomTask = tasks[Math.floor(Math.random() * tasks.length)];
    dispatch({ type: "ADD_TASK", payload: randomTask }); // Reducer usage
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        {/* Header Section */}
        <div className="dashboard-header">
          <h1 className="dashboard-title">Dashboard & Reports</h1>
          <p className="dashboard-subtitle">Overview of your task management system</p>
        </div>

        {/* Stats Grid */}
        <div className="stats-grid">
          <div className="stat-box">
            <div className="stat-icon">📊</div>
            <div className="stat-info">
              <div className="stat-value">{taskStats.total}</div>
              <div className="stat-name">Total Tasks</div>
            </div>
          </div>

          <div className="stat-box">
            <div className="stat-icon">✅</div>
            <div className="stat-info">
              <div className="stat-value">{taskStats.completed}</div>
              <div className="stat-name">Completed</div>
            </div>
          </div>

          <div className="stat-box">
            <div className="stat-icon">⏳</div>
            <div className="stat-info">
              <div className="stat-value">{taskStats.pending}</div>
              <div className="stat-name">Pending</div>
            </div>
          </div>

          <div className="stat-box">
            <div className="stat-icon">📈</div>
            <div className="stat-info">
              <div className="stat-value">{taskStats.completionRate}%</div>
              <div className="stat-name">Completion Rate</div>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="progress-section">
          <div className="progress-label">Task Completion Progress</div>
          <div className="progress-bar-container">
            <div
              className="progress-bar-fill"
              style={{ width: `${taskStats.completionRate}%` }}
            ></div>
          </div>
          <div className="progress-text">{taskStats.completionRate}% Complete</div>
        </div>

        {/* Filter Section */}
        <div className="filter-section">
          <h3 className="filter-title">Filter Tasks</h3>
          <div className="filter-buttons">
            <button
              className={`filter-btn ${filterType === "all" ? "active" : ""}`}
              onClick={() => setFilterType("all")}
            >
              All Tasks
            </button>
            <button
              className={`filter-btn ${filterType === "completed" ? "active" : ""}`}
              onClick={() => setFilterType("completed")}
            >
              Completed
            </button>
            <button
              className={`filter-btn ${filterType === "pending" ? "active" : ""}`}
              onClick={() => setFilterType("pending")}
            >
              Pending
            </button>
          </div>
        </div>

        {/* Tasks Display */}
        <div className="tasks-report">
          <h3 className="report-title">Tasks Report ({filteredTasks.length})</h3>
          {filteredTasks.length > 0 ? (
            <div className="report-list">
              {filteredTasks.map((task, index) => (
                <div key={index} className="report-item">
                  <div className="report-item-header">
                    <span className="item-index">{index + 1}</span>
                    <span className="item-text">{task}</span>
                    <span className="item-status">
                      {index < taskStats.completed ? "✓ Completed" : "⊙ Pending"}
                    </span>
                  </div>
                  <div className="item-actions">
                    <button
                      className="action-btn-delete"
                      onClick={() => dispatch({ type: "DELETE_TASK", payload: state.tasks.indexOf(task) })}
                      title="Delete task"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-report">
              <p>No tasks in this category. Start adding tasks!</p>
            </div>
          )}
        </div>

        {/* Activity Summary */}
        <div className="activity-section">
          <h3 className="activity-title">Activity Summary</h3>
          <div className="activity-grid">
            <div className="activity-item">
              <span className="activity-label">Current Theme:</span>
              <span className="activity-value">{activitySummary.theme.toUpperCase()}</span>
            </div>
            <div className="activity-item">
              <span className="activity-label">Created Today:</span>
              <span className="activity-value">{activitySummary.createdToday} tasks</span>
            </div>
            <div className="activity-item">
              <span className="activity-label">Last Task:</span>
              <span className="activity-value">{activitySummary.lastActivity}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="action-section">
          <button className="action-btn-primary" onClick={handleAddRandomTask}>
            + Add Sample Task
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
