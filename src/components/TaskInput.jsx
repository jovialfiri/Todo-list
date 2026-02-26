import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../store/todoSlice";

function TaskInput() {
    const [title, setTitle] = useState("");
    const dispatch = useDispatch();

    const handleAdd = () => {
        if (title.trim() === "") return;
        dispatch(addTask(title.trim()));
        setTitle("");
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter") handleAdd();
    };

    return (
        <div className="task-input-container">
            <input
                id="task-input"
                type="text"
                placeholder="What needs to be done?"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                onKeyDown={handleKeyDown}
                className="task-input"
            />
            <button id="add-task-btn" onClick={handleAdd} className="btn btn-add">
                <span className="btn-icon">+</span> Add Task
            </button>
        </div>
    );
}

export default TaskInput;
