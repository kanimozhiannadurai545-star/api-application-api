
const express = require("express");
const app = express();

const applicationRoutes = require("./routes/applicationRoutes");
console.log("Application routes loaded:", typeof applicationRoutes);

app.use(express.json());

// Application API routes
app.use("/api/applications", applicationRoutes);
app.get("/api-check", (req, res) => {
    res.json({ message: "API route working" });
});
app.get("/test", (req, res) => {
    res.send("Test route working");
});

// Home route
app.get("/", (req, res) => {
    res.send("Application API is running");
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
