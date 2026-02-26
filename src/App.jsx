import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";

function App() {
  return (
    <div className="app">
      <div className="app-container">
        <header className="app-header">
          <h1 className="app-title">
            <span className="title-icon">✅</span> Todo List
          </h1>
          <p className="app-subtitle">Stay organized, stay productive</p>
        </header>
        <TaskInput />
        <TaskList />
      </div>
    </div>
  );
}

export default App;
