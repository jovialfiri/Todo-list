import { useDispatch } from "react-redux";
import { toggleStatus, deleteTask } from "../store/todoSlice";

function TaskItem({ task, index }) {
    const dispatch = useDispatch();
    const isDone = task.status === "Done";

    return (
        <div className={`task-item ${isDone ? "task-done" : ""}`}>
            <div className="task-info">
                <span className={`task-title ${isDone ? "title-done" : ""}`}>
                    {task.title}
                </span>
                <span className={`status-badge ${isDone ? "badge-done" : "badge-pending"}`}>
                    {task.status}
                </span>
            </div>
            <div className="task-actions">
                <button
                    id={`toggle-btn-${index}`}
                    onClick={() => dispatch(toggleStatus(index))}
                    className={`btn btn-toggle ${isDone ? "btn-undo" : "btn-complete"}`}
                >
                    {isDone ? "↩ Undo" : "✓ Done"}
                </button>
                <button
                    id={`delete-btn-${index}`}
                    onClick={() => dispatch(deleteTask(index))}
                    className="btn btn-delete"
                >
                    ✕ Delete
                </button>
            </div>
        </div>
    );
}

export default TaskItem;
