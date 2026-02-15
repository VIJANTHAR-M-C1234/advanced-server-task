const express = require("express");
const bodyParser = require("body-parser");
const morgan = require("morgan");

const logger = require("./middleware/logger");
const userRoutes = require("./routes/userRoutes");

const app = express();

// Middleware
app.use(bodyParser.json());
app.use(morgan("dev"));
app.use(logger);

// Routes
app.use("/users", userRoutes);

// Start server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
