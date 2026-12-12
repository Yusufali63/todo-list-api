# Database Documentation
## To-Do List REST API

### 1. Introduction

This project uses MongoDB Atlas as its cloud database to store task information. Mongoose is used as an Object Data Modeling (ODM) library to connect the Node.js application with MongoDB and manage database operations.

### 2. Database Information

- Database Name: todoDB
- Collection Name: tasks
- Database Type: NoSQL Database
- Database Provider: MongoDB Atlas
- ODM: Mongoose

### 3. Database Schema

The tasks collection stores the following fields:

| Field Name | Data Type | Description |
|---|---|---|
| _id | ObjectId | Automatically generated unique identifier |
| title | String | Required task title, maximum 100 characters |
| description | String | Optional task description |
| isCompleted | Boolean | Indicates whether the task is completed; default is false |
| dueDate | Date | Optional deadline for the task |
| createdAt | Date | Automatically stores the task creation date |
| updatedAt | Date | Automatically stores the last modification date |

### 4. MongoDB Atlas Configuration

The database is hosted using MongoDB Atlas.

The following steps are used to configure the database:

1. Create an account on MongoDB Atlas.
2. Create a free MongoDB cluster.
3. Create a database user with a username and password.
4. Configure Network Access by adding the current IP address.
5. Select the Connect option in MongoDB Atlas.
6. Choose Drivers and select Node.js.
7. Copy the MongoDB connection string.
8. Add the connection string to the project's environment file.

### 5. Environment Variables

The project uses a `.env` file to store database connection details.

Example:

    PORT=5000
    MONGO_URI=your_mongodb_connection_string

The actual MongoDB connection string should replace the placeholder.

The `.env` file is included in `.gitignore` to prevent private database credentials from being uploaded to GitHub.

### 6. Required Dependencies

The following packages are used for the database connection and server:

- mongoose: Connects the application with MongoDB and manages database models.
- express: Handles API requests and responses.
- dotenv: Loads environment variables from the `.env` file.

Install the packages using:

    npm install express mongoose dotenv

For development, Nodemon is also installed:

    npm install --save-dev nodemon

### 7. Database Connection

The application connects to MongoDB Atlas using Mongoose.

The connection is configured in `server.js` using:

    mongoose.connect(process.env.MONGO_URI)

After a successful connection, the server starts running on port 5000.

### 8. Database Operations

The application performs the following database operations through the Task model:

- Create: Adds a new task to the database.
- Read: Retrieves all tasks or a specific task.
- Update: Changes existing task information.
- Delete: Removes a task from the database.

Mongoose methods such as `save()`, `find()`, `findById()`, `findByIdAndUpdate()`, and `findByIdAndDelete()` are used to perform these operations.

### 9. Data Persistence

MongoDB Atlas stores task information permanently in the database. The task records remain available even after the application server is stopped or restarted.

The timestamps option in the Mongoose schema automatically maintains the `createdAt` and `updatedAt` fields.

### 10. Conclusion

MongoDB Atlas provides cloud-based database storage for the To-Do List REST API. Mongoose makes database operations easier by providing a structured Task model. Together, they allow the application to store, retrieve, update, and delete task information efficiently.
