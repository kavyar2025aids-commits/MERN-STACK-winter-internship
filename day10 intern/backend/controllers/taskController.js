import Task from '../models/Task.js';

// Get all tasks
export const getTasks = async (req, res) => {
    try {
        let tasks;
        if (req.user.role === 'admin') {
            // Admins see all tasks
            tasks = await Task.find().populate('assignedTo', 'name email').populate('createdBy', 'name');
        } else {
            // Members only see tasks assigned to them
            tasks = await Task.find({ assignedTo: req.user._id }).populate('assignedTo', 'name email').populate('createdBy', 'name');
        }
        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Create a task
export const createTask = async (req, res) => {
    try {
        const task = await Task.create({
            ...req.body,
            createdBy: req.user._id
        });
        res.status(201).json(task);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Update a task
export const updateTask = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);
        if (!task) return res.status(404).json({ message: "Task not found" });

        // Only Admin or the creator can update
        if (req.user.role !== 'admin' && task.createdBy.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: "Not authorized to update this task" });
        }

        const updatedTask = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.status(200).json(updatedTask);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Delete a task (Admin Only)
export const deleteTask = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);
        if (!task) return res.status(404).json({ message: "Task not found" });

        // Middleware should already block this, but double checking
        if (req.user.role !== 'admin') {
            return res.status(403).json({ message: "Only admins can delete tasks" });
        }

        await task.deleteOne();
        res.status(200).json({ message: "Task deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};