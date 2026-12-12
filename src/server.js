
const express = require("express");
const app = express();

const applicationRoutes = require("./routes/applicationRoutes");

app.use(express.json());

// Application API routes
app.use("/api/applications", applicationRoutes);

// Home route
app.get("/", (req, res) => {
    res.send("Application API is running");
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
