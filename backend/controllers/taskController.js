
const Task = require("../models/Task");

// Create Task
const createTask = async (req, res) => {
    try {
        const { title, description, dueDate } = req.body;

        if (!title) {
            return res.status(400).json({
                success: false,
                message: "Task title is required"
            });
        }

        const userId = req.user.id || req.user.userId || req.user._id;

        const task = await Task.create({
            title,
            description,
            dueDate,
            user: userId
        });

        res.status(201).json({
            success: true,
            message: "Task created successfully",
            task
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Get All Tasks
const getTasks = async (req, res) => {
    try {
        const userId = req.user.id || req.user.userId || req.user._id;

        const tasks = await Task.find({ user: userId });

        res.status(200).json({
            success: true,
            tasks
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Update Task
const updateTask = async (req, res) => {
    try {
        const userId = req.user.id || req.user.userId || req.user._id;

        const task = await Task.findOneAndUpdate(
            { _id: req.params.id, user: userId },
            req.body,
            { new: true, runValidators: true }
        );

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            task
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Delete Task
const deleteTask = async (req, res) => {
    try {
        const userId = req.user.id || req.user.userId || req.user._id;

        const task = await Task.findOneAndDelete({
            _id: req.params.id,
            user: userId
        });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    createTask,
    getTasks,
    updateTask,
    deleteTask
};
