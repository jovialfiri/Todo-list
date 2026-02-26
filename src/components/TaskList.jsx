import { useSelector } from "react-redux";
import TaskItem from "./TaskItem";

function TaskList() {
    const tasks = useSelector((state) => state.todo.tasks);

    return (
        <div className="task-list">
            {tasks.length === 0 ? (
                <div className="empty-state">
                    <div className="empty-icon">📋</div>
                    <p className="empty-text">No tasks yet. Add one above!</p>
                </div>
            ) : (
                tasks.map((task, index) => (
                    <TaskItem key={index} task={task} index={index} />
                ))
            )}
        </div>
    );
}

export default TaskList;
