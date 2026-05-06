import { useState, useEffect, useCallback } from 'react';
import { getTaskList, createTask, updateTask, toggleTask, deleteTask } from '../../api/apiHandler';
import { TOAST_SUCCESS, TOAST_ERROR, SWEET_CONFIRM } from '../../api/commonService';
import { VITE_APP_SUCCESS } from '../../app.config';
import Navbar from '../../components/Navbar';

const TaskDashboard = () => {
    const [tasks, setTasks] = useState([]);
    const [pagination, setPagination] = useState({ total: 0, page: 1, limit: 10, totalPages: 1 });
    const [loading, setLoading] = useState(true);
    const [filterCompleted, setFilterCompleted] = useState('');
    const [search, setSearch] = useState('');
    const [searchInput, setSearchInput] = useState('');

    const [showModal, setShowModal] = useState(false);
    const [editingTask, setEditingTask] = useState(null);
    const [taskTitle, setTaskTitle] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [titleError, setTitleError] = useState('');

    const userName = sessionStorage.getItem('Aname');

    const fetchTasks = useCallback(async (page = 1) => {
        setLoading(true);
        try {
            const params = { page, limit: 10 };
            if (filterCompleted !== '') params.completed = filterCompleted;
            if (search) params.search = search;

            const res = await getTaskList(params);
            if (res.code == VITE_APP_SUCCESS) {
                setTasks(res.data.tasks);
                setPagination(res.data.pagination);
            } else {
                TOAST_ERROR(res.message);
            }
        } catch {
            TOAST_ERROR('Failed to fetch tasks');
        }
        setLoading(false);
    }, [filterCompleted, search]);

    useEffect(() => {
        fetchTasks(1);
    }, [fetchTasks]);

    const handleSearch = (e) => {
        e.preventDefault();
        setSearch(searchInput);
    };

    const handleClearSearch = () => {
        setSearchInput('');
        setSearch('');
    };

    const openAddModal = () => {
        setEditingTask(null);
        setTaskTitle('');
        setTitleError('');
        setShowModal(true);
    };

    const openEditModal = (task) => {
        setEditingTask(task);
        setTaskTitle(task.title);
        setTitleError('');
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setEditingTask(null);
        setTaskTitle('');
        setTitleError('');
    };

    const handleSubmitTask = async (e) => {
        e.preventDefault();
        if (!taskTitle.trim()) {
            setTitleError('Task title is required');
            return;
        }
        setTitleError('');
        setSubmitting(true);

        try {
            let res;
            if (editingTask) {
                res = await updateTask(editingTask._id, { title: taskTitle.trim(), completed: editingTask.completed });
            } else {
                res = await createTask({ title: taskTitle.trim() });
            }

            if (res.code == VITE_APP_SUCCESS) {
                TOAST_SUCCESS(res.message);
                closeModal();
                fetchTasks(editingTask ? pagination.page : 1);
            } else {
                TOAST_ERROR(res.message);
            }
        } catch {
            TOAST_ERROR(editingTask ? 'Failed to update task' : 'Failed to create task');
        }
        setSubmitting(false);
    };

    const handleToggle = async (task) => {
        try {
            const res = await toggleTask(task._id);
            if (res.code == VITE_APP_SUCCESS) {
                TOAST_SUCCESS(res.message);
                fetchTasks(pagination.page);
            } else {
                TOAST_ERROR(res.message);
            }
        } catch {
            TOAST_ERROR('Failed to update task status');
        }
    };

    const handleDelete = async (task) => {
        const result = await SWEET_CONFIRM('Delete Task', `Are you sure you want to delete "${task.title}"?`);
        if (!result.isConfirmed) return;

        try {
            const res = await deleteTask(task._id);
            if (res.code == VITE_APP_SUCCESS) {
                TOAST_SUCCESS(res.message);
                fetchTasks(pagination.page);
            } else {
                TOAST_ERROR(res.message);
            }
        } catch {
            TOAST_ERROR('Failed to delete task');
        }
    };

    const completedCount = tasks.filter((t) => t.completed).length;
    const pendingCount = tasks.filter((t) => !t.completed).length;

    return (
        <>
            <Navbar />
            <div className="page-wrapper">
                <div className="container">
                    {/* Welcome Banner */}
                    <div className="welcome-banner">
                        <div>
                            <h4>Task Dashboard</h4>
                            <p>Welcome back, {userName}. Manage your tasks below.</p>
                        </div>
                        <button className="btn btn-light btn-sm" onClick={openAddModal} id="btn-add-task">
                            + Add Task
                        </button>
                    </div>

                    {/* Stats */}
                    <div className="row g-3 mb-4">
                        <div className="col-md-4">
                            <div className="card stat-card">
                                <div className="card-body text-center">
                                    <div className="stat-number">{pagination.total}</div>
                                    <div className="stat-label">Total Tasks</div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="card stat-card">
                                <div className="card-body text-center">
                                    <div className="stat-number text-success">{completedCount}</div>
                                    <div className="stat-label">Completed</div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="card stat-card">
                                <div className="card-body text-center">
                                    <div className="stat-number text-warning">{pendingCount}</div>
                                    <div className="stat-label">Pending</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Filter & Search */}
                    <div className="filter-bar d-flex flex-wrap align-items-center gap-3">
                        <form onSubmit={handleSearch} className="d-flex gap-2 flex-grow-1">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Search tasks..."
                                value={searchInput}
                                onChange={(e) => setSearchInput(e.target.value)}
                                id="input-search-tasks"
                            />
                            <button type="submit" className="btn btn-dark btn-sm">Search</button>
                            {search && (
                                <button type="button" className="btn btn-outline-dark btn-sm" onClick={handleClearSearch}>
                                    Clear
                                </button>
                            )}
                        </form>
                        <select
                            className="form-select"
                            style={{ maxWidth: '180px' }}
                            value={filterCompleted}
                            onChange={(e) => setFilterCompleted(e.target.value)}
                            id="select-filter-status"
                        >
                            <option value="">All Tasks</option>
                            <option value="true">Completed</option>
                            <option value="false">Pending</option>
                        </select>
                    </div>

                    {/* Task List */}
                    {loading ? (
                        <div className="spinner-center">
                            <div className="spinner-border text-dark" role="status">
                                <span className="visually-hidden">Loading...</span>
                            </div>
                        </div>
                    ) : tasks.length === 0 ? (
                        <div className="empty-state">
                            <p>No tasks found. Click "Add Task" to get started.</p>
                        </div>
                    ) : (
                        <>
                            <div className="table-wrapper mt-3">
                                <table className="table table-hover mb-0" id="table-tasks">
                                    <thead>
                                        <tr>
                                            <th style={{ width: '50px' }}>#</th>
                                            <th>Title</th>
                                            <th style={{ width: '120px' }}>Status</th>
                                            <th style={{ width: '170px' }}>Created</th>
                                            <th style={{ width: '180px' }}>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {tasks.map((task, index) => (
                                            <tr key={task._id} className={task.completed ? 'task-row-completed' : ''}>
                                                <td>{(pagination.page - 1) * pagination.limit + index + 1}</td>
                                                <td>
                                                    <span className={task.completed ? 'task-title-completed' : ''}>
                                                        {task.title}
                                                    </span>
                                                </td>
                                                <td>
                                                    <span
                                                        className={`badge ${task.completed ? 'bg-success' : 'bg-warning text-dark'}`}
                                                        style={{ cursor: 'pointer' }}
                                                        onClick={() => handleToggle(task)}
                                                        title="Click to toggle status"
                                                    >
                                                        {task.completed ? 'Completed' : 'Pending'}
                                                    </span>
                                                </td>
                                                <td className="text-muted">
                                                    {new Date(task.createdAt).toLocaleDateString('en-US', {
                                                        year: 'numeric', month: 'short', day: 'numeric'
                                                    })}
                                                </td>
                                                <td>
                                                    <div className="d-flex gap-2">
                                                        <button
                                                            className="btn btn-outline-dark btn-sm"
                                                            onClick={() => openEditModal(task)}
                                                        >
                                                            Edit
                                                        </button>
                                                        <button
                                                            className="btn btn-outline-danger btn-sm"
                                                            onClick={() => handleDelete(task)}
                                                        >
                                                            Delete
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* Pagination */}
                            {pagination.totalPages > 1 && (
                                <div className="d-flex justify-content-between align-items-center mt-3">
                                    <span className="text-muted">
                                        Showing {(pagination.page - 1) * pagination.limit + 1} - {Math.min(pagination.page * pagination.limit, pagination.total)} of {pagination.total}
                                    </span>
                                    <nav>
                                        <ul className="pagination">
                                            <li className={`page-item ${pagination.page <= 1 ? 'disabled' : ''}`}>
                                                <button className="page-link" onClick={() => fetchTasks(pagination.page - 1)}>
                                                    Prev
                                                </button>
                                            </li>
                                            {Array.from({ length: pagination.totalPages }, (_, i) => i + 1)
                                                .filter((p) => p === 1 || p === pagination.totalPages || Math.abs(p - pagination.page) <= 2)
                                                .map((p, idx, arr) => (
                                                    <li key={p}>
                                                        {idx > 0 && arr[idx - 1] !== p - 1 && (
                                                            <span className="page-link disabled">...</span>
                                                        )}
                                                        <button
                                                            className={`page-link ${pagination.page === p ? 'active' : ''}`}
                                                            onClick={() => fetchTasks(p)}
                                                        >
                                                            {p}
                                                        </button>
                                                    </li>
                                                ))}
                                            <li className={`page-item ${pagination.page >= pagination.totalPages ? 'disabled' : ''}`}>
                                                <button className="page-link" onClick={() => fetchTasks(pagination.page + 1)}>
                                                    Next
                                                </button>
                                            </li>
                                        </ul>
                                    </nav>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>

            {/* Add / Edit Modal */}
            {showModal && (
                <div className="modal-backdrop-custom" onClick={closeModal}>
                    <div className="modal-dialog-custom" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">
                                    {editingTask ? 'Edit Task' : 'New Task'}
                                </h5>
                                <button type="button" className="btn-close" onClick={closeModal}></button>
                            </div>
                            <form onSubmit={handleSubmitTask}>
                                <div className="modal-body">
                                    <div className="mb-3">
                                        <label className="form-label">Task Title</label>
                                        <input
                                            type="text"
                                            className={`form-control ${titleError ? 'is-invalid' : ''}`}
                                            placeholder="Enter task title"
                                            value={taskTitle}
                                            onChange={(e) => { setTaskTitle(e.target.value); setTitleError(''); }}
                                            autoFocus
                                            id="input-task-title"
                                        />
                                        {titleError && <div className="invalid-feedback">{titleError}</div>}
                                    </div>
                                </div>
                                <div className="modal-footer">
                                    <button type="button" className="btn btn-outline-dark btn-sm" onClick={closeModal}>
                                        Cancel
                                    </button>
                                    <button type="submit" className="btn btn-dark btn-sm" disabled={submitting} id="btn-submit-task">
                                        {submitting ? 'Saving...' : editingTask ? 'Update' : 'Create'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default TaskDashboard;
