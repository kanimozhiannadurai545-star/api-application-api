
const express = require("express");
const router = express.Router();

const applications = [
    {
        application_id: "APP001",
        job_role: "Frontend Developer",
        status: "Applied",
        submitted_date: "2026-12-01",
        reviewer_role: "HR"
    },
    {
        application_id: "APP002",
        job_role: "Backend Developer",
        status: "Under Review",
        submitted_date: "2026-12-02",
        reviewer_role: "Technical Reviewer"
    },
    {
        application_id: "APP003",
        job_role: "Full Stack Developer",
        status: "Interview",
        submitted_date: "2026-12-03",
        reviewer_role: "HR"
    },
    {
        application_id: "APP004",
        job_role: "Java Developer",
        status: "Rejected",
        submitted_date: "2026-12-04",
        reviewer_role: "Technical Reviewer"
    },
    {
        application_id: "APP005",
        job_role: "UI Developer",
        status: "Selected",
        submitted_date: "2026-12-05",
        reviewer_role: "HR"
    }
];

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

    applications.push(newApplication);

    res.status(201).json(newApplication);
});

// 2. List applications
router.get("/", (req, res) => {
    res.json(applications);
});

// 3. Get application status
router.get("/:id/status", (req, res) => {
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
