import React from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

const App = () => {
  const [refresh, setRefresh] = React.useState(false);

  const handleTaskAdded = () => {
    setRefresh(!refresh);
  };

  return (
    <div style={{ width: "60%", margin: "auto", textAlign: "center" }}>
      <h1>Task Tracker</h1>
      <TaskForm onTaskAdded={handleTaskAdded} />
      <TaskList key={refresh} />
    </div>
  );
};

export default App;