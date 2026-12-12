
const express = require("express");
const router = express.Router();
const fs = require("fs");
const path = require("path");

const csvFilePath = path.join(__dirname, "../data/practice-data.csv");

function readApplications() {
    const data = fs.readFileSync(csvFilePath, "utf8").trim().split(/\r?\n/);

    return data.slice(1).filter(line => line.trim() !== "").map(line => {
        const values = line.split(",");

        return {
            application_id: values[0],
            job_role: values[1],
            status: values[2],
            submitted_date: values[3],
            reviewer_role: values[4]
        };
    });
}
function saveApplication(application) {
    const row = [
        application.application_id,
        application.job_role,
        application.status,
        application.submitted_date,
        application.reviewer_role
    ].join(",") + "\n";

    fs.appendFileSync(csvFilePath, row);
}

const allowedStatuses = [
    "Applied",
    "Under Review",
    "Interview",
    "Rejected",
    "Selected"
];

// 1. Create application
router.post("/", (req, res) => {
    const { application_id, job_role, status, submitted_date, reviewer_role } = req.body;
    const applications = readApplications();

    if (!application_id || !job_role || !status || !submitted_date || !reviewer_role) {
        return res.status(400).json({
            error: "All fields are required"
        });
    }

    if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
            error: "Invalid application status"
        });
    }

    if (applications.some(app => app.application_id === application_id)) {
        return res.status(409).json({
            error: "Application ID already exists"
        });
    }

    const newApplication = {
        application_id,
        job_role,
        status,
        submitted_date,
        reviewer_role
    };

    saveApplication(newApplication);

    res.status(201).json(newApplication);
});

// 2. List applications
router.get("/", (req, res) => {
    const applications = readApplications();
    res.json(applications);
});

// 3. Get application status
router.get("/:id/status", (req, res) => {
    const applications = readApplications();

    const application = applications.find(
        app => app.application_id === req.params.id
    );

    if (!application) {
        return res.status(404).json({
            error: "Application not found"
        });
    }

    res.json({
        application_id: application.application_id,
        status: application.status
    });
});

module.exports = router;
