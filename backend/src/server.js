const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 4000;
const HOST = process.env.HOST || "0.0.0.0";

app.use(cors());
app.use(express.json());

const user = {
  id: "u1",
  name: "You",
  email: "student@university.edu",
  points: 1250,
  streak: 12,
  rank: 42
};

const tasks = [
  {
    id: "t1",
    title: "Cycle to Campus",
    subtitle: "Save CO2, earn points",
    reward: 30,
    progress: 0
  },
  {
    id: "t2",
    title: "Plant a tree event",
    subtitle: "Community garden this Saturday",
    reward: 100,
    progress: 50
  }
];

const dailyChallenge = {
  id: "c1",
  title: "Bring a reusable water bottle",
  description: "Ditch single-use plastic and refill at campus hydration stations.",
  reward: 50,
  impact: "Save 5 plastic bottles",
  joined: 1240
};

const events = [
  {
    id: "e1",
    title: "Coastal Conservation Clean-up",
    category: "Sustainability",
    date: "Sat, Oct 14 • 8:00 AM - 12:00 PM",
    location: "North Beach Point",
    reward: 100,
    description: "Join students to remove waste and protect marine life."
  },
  {
    id: "e2",
    title: "Zero-Waste Living Workshop",
    category: "Workshop",
    date: "Mon, Oct 16 • 4:00 PM",
    location: "Student Union",
    reward: 50,
    description: "Practical strategies to reduce waste in daily campus life."
  },
  {
    id: "e3",
    title: "Community Garden Prep",
    category: "Community",
    date: "Wed, Oct 18 • 10:00 AM",
    location: "East Quad",
    reward: 75,
    description: "Help prep soil and beds for winter planting season."
  }
];

const leaderboard = [
  { rank: 1, name: "Alex Chen", points: 5890, badge: "Eco Champion" },
  { rank: 2, name: "Marcus T.", points: 4120, badge: "Sustainability Lead" },
  { rank: 3, name: "David M.", points: 3950, badge: "Community Hero" },
  { rank: 4, name: "Emma L.", points: 3100, badge: "Eco Warrior" },
  { rank: 5, name: "Michael B.", points: 2850, badge: "Trailblazer" },
  { rank: 12, name: "You", points: 1250, badge: "Rising Star" },
  { rank: 13, name: "John D.", points: 1100, badge: "Contributor" },
  { rank: 14, name: "Mia R.", points: 950, badge: "Starter" }
];

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "campuspulse-dummy-backend" });
});

app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required." });
  }

  res.json({
    token: "dummy-token-123",
    user
  });
});

app.get("/api/dashboard", (req, res) => {
  res.json({
    user,
    tasks,
    dailyChallenge
  });
});

app.get("/api/events", (req, res) => {
  res.json({ events });
});

app.get("/api/leaderboard", (req, res) => {
  res.json({
    entries: leaderboard,
    currentUser: { rank: 12, points: user.points }
  });
});

app.get("/api/challenges/daily", (req, res) => {
  res.json(dailyChallenge);
});

app.post("/api/challenges/daily/submit", (req, res) => {
  const { note } = req.body;

  res.json({
    success: true,
    message: note
      ? "Proof submitted. Note saved successfully."
      : "Proof submitted. You earned 50 points.",
    earnedPoints: 50,
    newPoints: user.points + 50
  });
});

const server = app.listen(PORT, HOST, () => {
  console.log(`Dummy backend running at http://localhost:${PORT}`);
});

server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    console.error(`Port ${PORT} is already in use. Stop the existing backend process first.`);
    process.exit(1);
  }

  console.error("Backend failed to start:", error);
  process.exit(1);
});
