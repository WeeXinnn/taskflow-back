const router = require("express").Router(); // Import the Express router to define routes for task management
const Task = require("../models/Task"); // Import the Task model to interact with the tasks collection in the database
const auth = require("../middleware/auth"); // Import authentication middleware to protect task routes

//GET all tasks
router.get("/", auth, async (req, res) => {
  try {
    const { status, priority, search } = req.query; // Extract status, priority, and search query parameters from the request
    let filter = {};

    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (search) filter.title = { $regex: search, $options: "i" }; // Use regex to perform a case-insensitive search on the task title

    const tasks = await Task.find(filter)
      .populate("assignedTo", "name email")
      .sort({ createdAt: -1 }); // Find tasks based on the filter criteria and populate assignedTo and createdBy fields with user information
    res.json(tasks); // Return the list of tasks in the response
  } catch (err) {
    res.status(500).json({ message: "Server error" }); // If an error occurs, return a 500 status with an error message
  }
});

// GET single task
router.get("/:id", auth, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id).populate(
      "assignedTo",
      "name email",
    );
    if (!task) return res.status(404).json({ msg: "Task not found" });
    res.json(task);
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
});

// POST create task
router.post("/", auth, async (req, res) => {
  try {
    const task = new Task({ ...req.body, createdBy: req.user.id });
    await task.save();
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
});

// PUT update task
router.put("/:id", auth, async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true },
    );
    if (!task) return res.status(404).json({ msg: "Task not found" });
    res.json(task);
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
});

// DELETE task
router.delete("/:id", auth, async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ msg: "Task deleted" });
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
});

// GET stats for dashboard
router.get("/meta/stats", auth, async (req, res) => {
  try {
    const total = await Task.countDocuments();
    const done = await Task.countDocuments({ status: "done" });
    const inProgress = await Task.countDocuments({ status: "in-progress" });
    const overdue = await Task.countDocuments({
      dueDate: { $lt: new Date() },
      status: { $ne: "done" },
    });
    res.json({ total, done, inProgress, overdue });
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;
