const path = require("path");
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const frontendDir = path.join(__dirname, "frontend");

process.on("uncaughtException", (error) => {
  console.error("Uncaught exception:", error);
});

process.on("unhandledRejection", (reason) => {
  console.error("Unhandled promise rejection:", reason);
});

app.use(cors());
app.use(express.json());
app.use(express.static(frontendDir));

app.get("/api/health", (req, res) => {
  res.status(200).send("OK");
});

app.get("/", (req, res) => {
  res.sendFile(path.join(frontendDir, "index.html"));
});

app.post("/analyze", (req, res) => {
  try {
    const { jobText } = req.body;

    if (!jobText) {
      return res.status(400).json({ error: "Job text is required" });
    }

    let score = 0;
    const reasons = [];
    const text = String(jobText).toLowerCase();

    if (
      text.includes("pay") ||
      text.includes("fee") ||
      text.includes("registration")
    ) {
      score += 30;
      reasons.push("Asking for payment");
    }

    if (text.includes("earn") && text.includes("week")) {
      score += 25;
      reasons.push("Unrealistic salary offer");
    }

    if (text.includes("no experience")) {
      score += 15;
      reasons.push("No experience required");
    }

    if (text.includes("gmail") || text.includes("yahoo")) {
      score += 20;
      reasons.push("Unprofessional email domain");
    }

    let level = "Low";
    if (score > 60) {
      level = "High";
    } else if (score > 30) {
      level = "Medium";
    }

    return res.json({
      riskScore: score,
      riskLevel: level,
      reasons: reasons.length ? reasons : ["No major issues detected"],
    });
  } catch (error) {
    console.error("Error in /analyze:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

app.get("/company/:name", (req, res) => {
  try {
    const companyName = req.params.name.toLowerCase();

    const companies = [
      { name: "TCS", status: "Verified" },
      { name: "Infosys", status: "Verified" },
      { name: "FakeJobs Pvt Ltd", status: "Reported as Scam" },
    ];

    const company = companies.find(
      (item) => item.name.toLowerCase() === companyName
    );

    if (company) {
      return res.json(company);
    }

    return res.json({ name: req.params.name, status: "Unknown" });
  } catch (error) {
    console.error("Error in /company/:name:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

app.post("/report", (req, res) => {
  try {
    const { jobTitle, companyName, description, evidence } = req.body;

    if (!jobTitle || !companyName || !description) {
      return res
        .status(400)
        .json({ error: "All required fields must be filled" });
    }

    return res.json({
      message: "Scam report submitted successfully",
      report: {
        id: 1,
        jobTitle,
        companyName,
        description,
        evidence: evidence || "",
      },
    });
  } catch (error) {
    console.error("Error in /report:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

app.use((error, req, res, next) => {
  console.error("Express error:", error);
  res.status(500).json({ error: "Internal server error" });
});

const server = app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Open http://127.0.0.1:${PORT} in your browser`);
  console.log(`Fallback: http://localhost:${PORT}`);
});

server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    console.error(`Port ${PORT} is already in use.`);
  } else {
    console.error("Server failed to start:", error);
  }
  process.exit(1);
});

process.on("SIGINT", () => {
  console.log("Server stopped");
  server.close(() => process.exit(0));
});
