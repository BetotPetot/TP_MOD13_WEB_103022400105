
import { useState } from 'react';
import { suggestPriority } from '../services/api';

function TaskForm({ token, onSubmit }) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('medium');
    const [status, setStatus] = useState('pending');
    const [loadingAI, setLoadingAI] = useState(false);
    const [error, setError] = useState('');
    const [aiReason, setAiReason] = useState('');

    const handleSuggestPriority = async () => {
        if (!title.trim() || !description.trim()) {
            setError('Isi judul dan deskripsi terlebih dahulu.');
            return;
        }

        try {
            setLoadingAI(true);
            setError('');
            setAiReason('');

            const result = await suggestPriority(token, {
                title,
                description,
            });

            setPriority(result.priority);
            setAiReason(result.reason);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoadingAI(false);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title.trim()) {
            setError('Judul tugas wajib diisi.');
            return;
        }

        onSubmit({
            title,
            description,
            priority,
            status,
        });

        setTitle('');
        setDescription('');
        setPriority('medium');
        setStatus('pending');
        setAiReason('');
        setError('');
    };

    return (
        <form className="task-form" onSubmit={handleSubmit}>
            <h2>Add New Task</h2>

            <label>Task Title</label>
            <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter task title"
                required
            />

            <label>Description</label>
            <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your task"
            />

            <button
                type="button"
                onClick={handleSuggestPriority}
                disabled={loadingAI}
            >
                {loadingAI ? 'Asking AI...' : 'Suggest Priority with AI'}
            </button>

            {aiReason && (
                <p className="ai-reason">
                    AI Recommendation: {aiReason}
                </p>
            )}

            <label>Priority</label>
            <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
            >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
            </select>

            <label>Status</label>
            <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
            >
                <option value="pending">Pending</option>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
            </select>

            {error && <p className="error-message">{error}</p>}

            <button type="submit">
                Add Task
            </button>
        </form>
    );
}

export default TaskForm;
