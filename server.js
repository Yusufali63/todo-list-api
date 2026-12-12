const express = require("express");
const dotenv = require("dotenv");

const connectDB = require("./db");
const taskRoutes = require("./routes/taskRoutes");
const errorHandler = require("./middleware/error");

dotenv.config();

const app = express();

// Middleware to parse JSON requests
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.status(200).json({
    message: "To-Do List REST API is running"
  });
});

// Task routes
app.use("/api/tasks", taskRoutes);

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    message: "Route not found"
  });
});

// Global error handler (must be last)
app.use(errorHandler);

// Start server after database connection
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
