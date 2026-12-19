
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Dashboard.css";

function Dashboard() {
    const navigate = useNavigate();

    const [tasks, setTasks] = useState([]);
    const [activePage, setActivePage] = useState("Dashboard");
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(true);

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        dueDate: ""
    });

    const fetchTasks = async () => {
        try {
            const response = await API.get("/tasks");
            setTasks(response.data.tasks || []);
        } catch (error) {
            console.error("Error loading tasks:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    const handleAddTask = async (e) => {
        e.preventDefault();

        try {
            await API.post("/tasks", formData);

            alert("Task added successfully!");

            setFormData({
                title: "",
                description: "",
                dueDate: ""
            });

            setShowForm(false);
            await fetchTasks();

            setActivePage("My Tasks");

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Unable to add task"
            );
        }
    };

const handleCompleteTask = async (taskId) => {
    try {
        await API.put(`/tasks/${taskId}`, {
            status: "completed"
        });

        alert("Task completed successfully!");

        await fetchTasks();

    } catch (error) {
        alert(
            error.response?.data?.message ||
            "Unable to complete task"
        );
    }
};
const handleStartTask = async (taskId) => {
    try {
        await API.put(`/tasks/${taskId}`, {
            status: "in-progress"
        });

        await fetchTasks();

        alert("Task moved to In Progress!");

    } catch (error) {
        alert("Unable to update task status");
    }
};

    const totalTasks = tasks.length;

    const pendingTasks = tasks.filter(
        task => task.status === "pending"
    ).length;

    const completedTasks = tasks.filter(
        task => task.status === "completed"
    ).length;

    const inProgressTasks = tasks.filter(
        task => task.status === "in-progress"
    ).length;

    const displayedTasks =
        activePage === "Completed"
            ? tasks.filter(task => task.status === "completed")
            : tasks;

    return (
        <div className="dashboard-container">

            <aside className="sidebar">

                <h2>TaskFlow AI</h2>

                <nav>
                    {["Dashboard", "My Tasks", "Completed", "AI Assistant"].map(page => (
                        <button
                            key={page}
                            className={activePage === page ? "active" : ""}
                            onClick={() => setActivePage(page)}
                        >
                            {page}
                        </button>
                    ))}
                </nav>

                <button
                    className="logout-btn"
                    onClick={handleLogout}
                >
                    Logout
                </button>

            </aside>

            <main className="dashboard-main">

                <header className="dashboard-header">
                    <div>
                        <h1>{activePage}</h1>
                        <p>Welcome back! Manage your productivity smarter.</p>
                    </div>

                    <button
                        className="add-task-btn"
                        onClick={() => setShowForm(true)}
                    >
                        + Add New Task
                    </button>
                </header>

                {activePage === "Dashboard" && (
                    <>
                        <section className="stats-container">

                            <div
                                className="stat-card clickable"
                                onClick={() => setActivePage("My Tasks")}
                            >
                                <h3>Total Tasks</h3>
                                <h1>{totalTasks}</h1>
                            </div>

                            <div
                                className="stat-card clickable"
                                onClick={() => setActivePage("My Tasks")}
                            >
                                <h3>Pending Tasks</h3>
                                <h1>{pendingTasks}</h1>
                            </div>

                            <div
                                className="stat-card clickable"
                                onClick={() => setActivePage("Completed")}
                            >
                                <h3>Completed Tasks</h3>
                                <h1>{completedTasks}</h1>
                            </div>

                            <div
                                className="stat-card clickable"
                                onClick={() => setActivePage("My Tasks")}
                            >
                                <h3>In Progress</h3>
                                <h1>{inProgressTasks}</h1>
                            </div>

                        </section>
                    </>
                )}

                {activePage === "AI Assistant" ? (
                    <section className="task-section">
                        <h2>AI Task Assistant</h2>
                        <p>Use AI to generate task descriptions and break large tasks into smaller steps.</p>
                        <p>Your AI assistant section is ready for integration.</p>
                    </section>
                ) : (
                    <section className="task-section">

                        <h2>
                            {activePage === "Completed"
                                ? "Completed Tasks"
                                : "My Tasks"}
                        </h2>

                        {loading ? (
                            <p>Loading tasks...</p>
                        ) : displayedTasks.length === 0 ? (
                            <p>No tasks available. Add your first task!</p>
                        ) : (

displayedTasks.map(task => (
    <div className="task-item" key={task._id}>
        <div>
            <h3>{task.title}</h3>

            <p>{task.description}</p>

            <span>Status: {task.status}</span>

            {task.dueDate && (
                <p>
                    Due: {new Date(task.dueDate).toLocaleDateString()}
                </p>
            )}
        </div>

        {task.status !== "completed" && (
            <button
                className="complete-btn"
                onClick={() => handleCompleteTask(task._id)}
            >
                ✓ Mark as Complete
            </button>
        )}

        {task.status === "completed" && (
            <span className="completed-label">
                ✓ Completed
            </span>
        )}
    </div>
))

                            
                        )}

                    </section>
                )}

                {showForm && (
                    <div className="modal-overlay">
                        <div className="task-modal">

                            <h2>Create New Task</h2>

                            <form onSubmit={handleAddTask}>

                                <input
                                    type="text"
                                    placeholder="Task Title"
                                    value={formData.title}
                                    onChange={e =>
                                        setFormData({
                                            ...formData,
                                            title: e.target.value
                                        })
                                    }
                                    required
                                />

                                <textarea
                                    placeholder="Task Description"
                                    value={formData.description}
                                    onChange={e =>
                                        setFormData({
                                            ...formData,
                                            description: e.target.value
                                        })
                                    }
                                />

                                <label>Due Date</label>

                                <input
                                    type="date"
                                    value={formData.dueDate}
                                    onChange={e =>
                                        setFormData({
                                            ...formData,
                                            dueDate: e.target.value
                                        })
                                    }
                                />

                                <button type="submit">
                                    Save Task
                                </button>

                                <button
                                    type="button"
                                    className="cancel-btn"
                                    onClick={() => setShowForm(false)}
                                >
                                    Cancel
                                </button>

                            </form>

                        </div>
                    </div>
                )}

            </main>
        </div>
    );
}

export default Dashboard;
