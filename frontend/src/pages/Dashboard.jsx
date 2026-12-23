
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

    // Fetch all tasks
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

    // Logout
    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    // Add new task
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

    // Start task
    const handleStartTask = async (taskId) => {
        try {
            await API.put(`/tasks/${taskId}`, {
                status: "in-progress"
            });

            await fetchTasks();
            alert("Task moved to In Progress!");

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Unable to start task"
            );
        }
    };

    // Complete task
    const handleCompleteTask = async (taskId) => {
        try {
            await API.put(`/tasks/${taskId}`, {
                status: "completed"
            });

            await fetchTasks();
            alert("Task completed successfully!");

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Unable to complete task"
            );
        }
    };

    // Dashboard statistics
    const totalTasks = tasks.length;

    const pendingTasks = tasks.filter(
        task => task.status === "pending"
    ).length;

    const inProgressTasks = tasks.filter(
        task => task.status === "in-progress"
    ).length;

    const completedTasks = tasks.filter(
        task => task.status === "completed"
    ).length;

    // Display tasks according to selected page
    const displayedTasks =
        activePage === "Completed"
            ? tasks.filter(task => task.status === "completed")
            : activePage === "In Progress"
            ? tasks.filter(task => task.status === "in-progress")
            : activePage === "My Tasks"
            ? tasks
            : tasks;

    return (
        <div className="dashboard-container">

            {/* Sidebar */}
            <aside className="sidebar">
                <h2>TaskFlow AI</h2>

                <nav>
                    {[
                        "Dashboard",
                        "My Tasks",
                        "In Progress",
                        "Completed",
                        "AI Assistant"
                    ].map(page => (
                        <button
                            key={page}
                            className={
                                activePage === page ? "active" : ""
                            }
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

            {/* Main Content */}
            <main className="dashboard-main">

                {/* Header */}
                <header className="dashboard-header">
                    <div>
                        <h1>{activePage}</h1>
                        <p>
                            Welcome back! Manage your productivity smarter.
                        </p>
                    </div>

                    <button
                        className="add-task-btn"
                        onClick={() => setShowForm(true)}
                    >
                        + Add New Task
                    </button>
                </header>

                {/* Dashboard Statistics */}
                {activePage === "Dashboard" && (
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
                            onClick={() => setActivePage("In Progress")}
                        >
                            <h3>In Progress</h3>
                            <h1>{inProgressTasks}</h1>
                        </div>

                        <div
                            className="stat-card clickable"
                            onClick={() => setActivePage("Completed")}
                        >
                            <h3>Completed Tasks</h3>
                            <h1>{completedTasks}</h1>
                        </div>

                    </section>
                )}

                {/* AI Assistant */}
                {activePage === "AI Assistant" ? (

                    <section className="task-section">
                        <h2>AI Task Assistant</h2>

                        <p>
                            Use AI to generate task descriptions and
                            break large tasks into smaller steps.
                        </p>

                        <p>
                            Your AI assistant section is ready for
                            integration.
                        </p>
                    </section>

                ) : (

                    /* Task List */
                    <section className="task-section">

                        <h2>
                            {activePage === "Completed"
                                ? "Completed Tasks"
                                : activePage === "In Progress"
                                ? "In Progress Tasks"
                                : activePage === "My Tasks"
                                ? "My Tasks"
                                : "All Tasks"}
                        </h2>

                        {loading ? (
                            <p>Loading tasks...</p>
                        ) : displayedTasks.length === 0 ? (

                            <p>
                                No tasks available. Add your first task!
                            </p>

                        ) : (

                            displayedTasks.map(task => (

                                <div
                                    className="task-item"
                                    key={task._id}
                                >

                                    <div className="task-info">
                                        <h3>{task.title}</h3>

                                        <p>{task.description}</p>

                                        <span>
                                            Status: {task.status}
                                        </span>

                                        {task.dueDate && (
                                            <p>
                                                Due:{" "}
                                                {new Date(
                                                    task.dueDate
                                                ).toLocaleDateString()}
                                            </p>
                                        )}
                                    </div>

                                    <div className="task-actions">

                                        {/* Start button */}
                                        {task.status === "pending" && (
                                            <button
                                                className="start-btn"
                                                onClick={() =>
                                                    handleStartTask(task._id)
                                                }
                                            >
                                                Start
                                            </button>
                                        )}

                                        {/* Complete button */}
                                        {(task.status === "pending" ||
                                            task.status === "in-progress") && (
                                            <button
                                                className="complete-btn"
                                                onClick={() =>
                                                    handleCompleteTask(task._id)
                                                }
                                            >
                                                ✓ Mark as Complete
                                            </button>
                                        )}

                                        {/* Completed label */}
                                        {task.status === "completed" && (
                                            <span className="completed-label">
                                                ✓ Completed
                                            </span>
                                        )}

                                    </div>

                                </div>

                            ))
                        )}

                    </section>
                )}

                {/* Add Task Form */}
                {showForm && (

                    <div className="modal-overlay">

                        <div className="task-modal">

                            <h2>Add New Task</h2>

                            <form onSubmit={handleAddTask}>

                                <label>Task Title</label>

                                <input
                                    type="text"
                                    placeholder="Enter task title"
                                    value={formData.title}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            title: e.target.value
                                        })
                                    }
                                    required
                                />

                                <label>Description</label>

                                <textarea
                                    placeholder="Enter task description"
                                    value={formData.description}
                                    onChange={(e) =>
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
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            dueDate: e.target.value
                                        })
                                    }
                                />

                                <div className="modal-buttons">

                                    <button type="submit">
                                        Add Task
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => setShowForm(false)}
                                    >
                                        Cancel
                                    </button>

                                </div>

                            </form>

                        </div>

                    </div>
                )}

            </main>
        </div>
    );
}

export default Dashboard;
