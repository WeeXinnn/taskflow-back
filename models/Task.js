const mongoose = require("mongoose"); // Import mongoose library to define the schema

const TaskSchema = new mongoose.Schema({
  title: { type: String, required: true }, // Task title, required field
  description: { type: String }, // Task description, optional field
  status: {
    type: String,
    enum: ["todo", "in-progress", "done"],
    default: "todo",
  }, // Task status, can be 'todo', 'in-progress', or 'done', defaults to 'todo'
  priority : {
    type: String,
    enum: ["low", "medium", "high"],
    default: "medium",
  },
  dueDate: { type: Date }, // Task due date, optional field
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // Reference to the User model for task assignment
  createdBy : { type: mongoose.Schema.Types.ObjectId, ref: "User"}, 
}, { timestamps: true }); // Timestamps for createdAt and updatedAt

module.exports = mongoose.model("Task", TaskSchema); // Export the Task model based on the defined schema