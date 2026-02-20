import { useContext, useState } from "react";
import {
  Card,
  CardContent,
  TextField,
  Button,
  Box,
  Typography,
  List,
  ListItem,
  IconButton,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import { AppContext } from "../context/AppContext";
import "./Analytics.css";

const Analytics = () => {
  const { state, dispatch, totalTasks } = useContext(AppContext);
  const [task, setTask] = useState("");

  const handleAddTask = () => {
    if (task.trim()) {
      dispatch({ type: "ADD_TASK", payload: task });
      setTask("");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleAddTask();
    }
  };

  return (
    <div className="analytics-container">
      <Card className="analytics-card">
        <CardContent>
          <div className="header-section">
            <Typography variant="h2" className="page-title">
              Task Manager
            </Typography>
            <Typography variant="body1" className="page-subtitle">
              Organize and track your tasks efficiently
            </Typography>
          </div>

          <Box className="input-section">
            <Box className="input-wrapper">
              <TextField
                fullWidth
                placeholder="Add a new task..."
                value={task}
                onChange={(e) => setTask(e.target.value)}
                onKeyPress={handleKeyPress}
                variant="outlined"
                size="medium"
              />
              <Button
                variant="contained"
                onClick={handleAddTask}
                disabled={!task.trim()}
                startIcon={<AddIcon />}
                className="btn-add"
              >
                Add Task
              </Button>
            </Box>
          </Box>

          <Box className="stats-section">
            <Card className="stat-card">
              <CardContent className="stat-content">
                <div className="stat-number">{totalTasks}</div>
                <div className="stat-label">Total Tasks</div>
              </CardContent>
            </Card>
          </Box>

          <Box className="tasks-section">
            <Typography variant="h5" className="tasks-title">
              Your Tasks
            </Typography>
            {state.tasks && state.tasks.length > 0 ? (
              <List className="tasks-list">
                {state.tasks.map((t, i) => (
                  <ListItem key={i} className="task-item">
                    <div className="task-content">
                      <div className="task-number">{i + 1}</div>
                      <span className="task-text">{t}</span>
                    </div>
                    <IconButton
                      onClick={() =>
                        dispatch({ type: "DELETE_TASK", payload: i })
                      }
                      className="btn-delete"
                      title="Delete task"
                      size="small"
                    >
                      <DeleteIcon />
                    </IconButton>
                  </ListItem>
                ))}
              </List>
            ) : (
              <Box className="empty-state">
                <Typography className="empty-text">
                  No tasks yet. Create one to get started!
                </Typography>
              </Box>
            )}
          </Box>
        </CardContent>
      </Card>
    </div>
  );
};

export default Analytics;