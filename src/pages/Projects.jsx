import { useContext, useMemo } from "react";
import { AppContext } from "../context/AppContext";
import "./Projects.css";

const Projects = () => {
  const { state } = useContext(AppContext);

  // useMemo - Calculate implementation details summary
  const implementationSummary = useMemo(() => {
    const features = [
      { name: "React Router", status: true },
      { name: "useContext", status: true },
      { name: "useReducer", status: true },
      { name: "useMemo", status: true },
      { name: "Modern UI", status: true },
      { name: "Responsive Design", status: true },
    ];
    
    const completedCount = features.filter(f => f.status).length;
    return { features, completedCount, total: features.length };
  }, []);

  const projectData = [
    {
      id: 1,
      title: "React Router",
      description: "Navigation across 3+ pages (Home, Projects, Analytics)",
      icon: "📍",
      color: "#a78bfa"
    },
    {
      id: 2,
      title: "Context API",
      description: "Global state management for theme and tasks",
      icon: "🌐",
      color: "#fbbf24"
    },
    {
      id: 3,
      title: "useReducer",
      description: "Structured state updates with 3+ actions",
      icon: "⚡",
      color: "#f472b6"
    },
    {
      id: 4,
      title: "useMemo Hook",
      description: "Optimized computations for task counts",
      icon: "🚀",
      color: "#34d399"
    },
    {
      id: 5,
      title: "Glassmorphism UI",
      description: "Modern frosted glass design with gradients",
      icon: "🎨",
      color: "#60a5fa"
    },
    {
      id: 6,
      title: "Responsive Layout",
      description: "Mobile-first design for all screen sizes",
      icon: "📱",
      color: "#fb7185"
    },
  ];

  return (
    <div className="projects-container">
      <div className="projects-wrapper">
        <div className="projects-header">
          <h2 className="projects-title">Implementation Features</h2>
          <p className="projects-subtitle">Experiment-4 Requirements & Deliverables</p>
        </div>

        <div className="progress-section">
          <div className="progress-card">
            <div className="progress-header">
              <h3 className="progress-title">Completion Status</h3>
              <div className="progress-percentage">{implementationSummary.completedCount}/{implementationSummary.total}</div>
            </div>
            <div className="progress-bar">
              <div 
                className="progress-fill"
                style={{ 
                  width: `${(implementationSummary.completedCount / implementationSummary.total) * 100}%` 
                }}
              ></div>
            </div>
            <p className="progress-text">
              All {implementationSummary.total} core requirements completed
            </p>
          </div>
        </div>

        <div className="projects-grid">
          {projectData.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-icon" style={{ color: project.color }}>
                {project.icon}
              </div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-badge">
                <span className="badge-text">Implemented</span>
              </div>
            </div>
          ))}
        </div>

        <div className="reducer-section">
          <h3 className="section-title">Reducer Actions</h3>
          <div className="actions-grid">
            <div className="action-card">
              <div className="action-type">ADD_TASK</div>
              <p className="action-description">Add a new task to the list</p>
            </div>
            <div className="action-card">
              <div className="action-type">DELETE_TASK</div>
              <p className="action-description">Remove a task by index</p>
            </div>
            <div className="action-card">
              <div className="action-type">TOGGLE_THEME</div>
              <p className="action-description">Switch between light and dark mode</p>
            </div>
          </div>
        </div>

        <div className="tech-stack">
          <h3 className="section-title">Tech Stack</h3>
          <div className="stack-tags">
            <span className="tag">React 18</span>
            <span className="tag">React Router v6</span>
            <span className="tag">Context API</span>
            <span className="tag">Hooks</span>
            <span className="tag">CSS3</span>
            <span className="tag">Glassmorphism</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;