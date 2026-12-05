
function TaskList({ tasks, onUpdate, onDelete }) {
    if (tasks.length === 0) {
        return (
            <div className="task-list">
                <h2>My Tasks</h2>
                <p className="empty-message">
                    Belum ada tugas. Silakan tambahkan tugas baru!
                </p>
            </div>
        );
    }

    return (
        <div className="task-list">
            <h2>My Tasks ({tasks.length})</h2>

            <div className="task-items">
                {tasks.map((task) => (
                    <div className="task-card" key={task.id}>
                        <div className="task-header">
                            <h3>{task.title}</h3>

                            <span className={`priority-badge ${task.priority}`}>
                                {task.priority.toUpperCase()}
                            </span>
                        </div>

                        <p className="task-description">
                            {task.description || 'Tidak ada deskripsi'}
                        </p>

                        <div className="task-footer">
                            <span className={`status-badge ${task.status}`}>
                                {task.status.replace('_', ' ').toUpperCase()}
                            </span>

                            <div className="task-actions">
                                {task.status !== 'completed' && (
                                    <button
                                        type="button"
                                        onClick={() =>
                                            onUpdate(task.id, { status: 'completed' })
                                        }
                                    >
                                        Complete
                                    </button>
                                )}

                                <button
                                    type="button"
                                    className="delete-button"
                                    onClick={() => onDelete(task.id)}
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default TaskList;
