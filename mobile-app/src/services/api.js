import { NativeModules, Platform } from "react-native";
import * as Linking from "expo-linking";

function getDevServerHost() {
  const scriptURL = NativeModules?.SourceCode?.scriptURL;

  const match =
    typeof scriptURL === "string"
      ? scriptURL.match(/\/\/([^/:]+)(?::\d+)?/)
      : null;
  if (match?.[1]) {
    return match[1];
  }

  const expoUrl = Linking.createURL("/");
  const fallbackMatch = expoUrl.match(/\/\/([^/:]+)(?::\d+)?/);
  return fallbackMatch?.[1] || null;
}

const devHost = getDevServerHost();

const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_URL ||
  (devHost
    ? `http://${devHost}:4000`
    : Platform.OS === "android"
      ? "http://10.0.2.2:4000"
      : "http://localhost:4000");

const mockUser = {
  id: "u1",
  name: "You",
  email: "student@university.edu",
  points: 1250,
  streak: 12,
  rank: 42
};

const mockTasks = [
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

const mockDailyChallenge = {
  id: "c1",
  title: "Bring a reusable water bottle",
  description: "Ditch single-use plastic and refill at campus hydration stations.",
  reward: 50,
  impact: "Save 5 plastic bottles",
  joined: 1240
};

const mockEvents = [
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

const mockLeaderboard = [
  { rank: 1, name: "Alex Chen", points: 5890, badge: "Eco Champion" },
  { rank: 2, name: "Marcus T.", points: 4120, badge: "Sustainability Lead" },
  { rank: 3, name: "David M.", points: 3950, badge: "Community Hero" },
  { rank: 4, name: "Emma L.", points: 3100, badge: "Eco Warrior" },
  { rank: 5, name: "Michael B.", points: 2850, badge: "Trailblazer" },
  { rank: 12, name: "You", points: 1250, badge: "Rising Star" },
  { rank: 13, name: "John D.", points: 1100, badge: "Contributor" },
  { rank: 14, name: "Mia R.", points: 950, badge: "Starter" }
];

function parseBody(body) {
  if (!body) {
    return {};
  }

  try {
    return JSON.parse(body);
  } catch {
    return {};
  }
}

function getMockResponse(path, options = {}) {
  if (path === "/api/auth/login") {
    const body = parseBody(options.body);
    if (!body.email || !body.password) {
      throw new Error("Email and password are required.");
    }

    return {
      token: "dummy-token-offline",
      user: mockUser,
      source: "local-mock"
    };
  }

  if (path === "/api/dashboard") {
    return {
      user: mockUser,
      tasks: mockTasks,
      dailyChallenge: mockDailyChallenge,
      source: "local-mock"
    };
  }

  if (path === "/api/events") {
    return { events: mockEvents, source: "local-mock" };
  }

  if (path === "/api/leaderboard") {
    return {
      entries: mockLeaderboard,
      currentUser: { rank: 12, points: mockUser.points },
      source: "local-mock"
    };
  }

  if (path === "/api/challenges/daily") {
    return { ...mockDailyChallenge, source: "local-mock" };
  }

  if (path === "/api/challenges/daily/submit") {
    return {
      success: true,
      message: "Proof submitted from offline mock mode.",
      earnedPoints: 50,
      newPoints: mockUser.points + 50,
      source: "local-mock"
    };
  }

  throw new Error("Endpoint not available in local mock mode.");
}

async function request(path, options = {}) {
  let response;

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      headers: { "Content-Type": "application/json", ...(options.headers || {}) },
      ...options
    });
  } catch (e) {
    return getMockResponse(path, options);
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.message || `Request failed: ${response.status}`);
  }

  return data;
}

export const api = {
  login: (email, password) =>
    request("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password })
    }),
  dashboard: () => request("/api/dashboard"),
  events: () => request("/api/events"),
  leaderboard: () => request("/api/leaderboard"),
  challengeDetail: () => request("/api/challenges/daily"),
  submitProof: (note) =>
    request("/api/challenges/daily/submit", {
      method: "POST",
      body: JSON.stringify({ note })
    })
};
