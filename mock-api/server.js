// Campus Resource Booking API, variant 2: study rooms and bookings.
// Data is held in memory, so it resets whenever the process restarts.
const crypto = require("node:crypto");
const express = require("express");
const jwt = require("jsonwebtoken");

// Without JWT_SECRET a random one is used, so tokens stop working on restart.
if (process.env.VERCEL && !process.env.JWT_SECRET) throw new Error("JWT_SECRET must be set");
const JWT_SECRET = process.env.JWT_SECRET || crypto.randomBytes(32).toString("hex");
const TIME_ZONE = "Asia/Karachi";
const STATUSES = ["pending", "approved", "completed"];

// Test accounts: student1 and staff1 come from the exam paper, the rest are extra students.
const users = [
  { id: "u1", username: "student1", password: "pass1234", role: "student" },
  { id: "u2", username: "staff1", password: "pass1234", role: "staff" },
  ...["awais", "ayesha", "arsalan", "asjad", "ahsan"].map((username, i) => ({
    id: `u${i + 3}`, username, password: "pass1234", role: "student",
  })),
];

const resources = [
  ["Iqbal Room", "Library, floor 1", 4, true],
  ["Jinnah Room", "Library, floor 1", 8, true],
  ["Fatima Room", "Library, floor 2", 6, true],
  ["Salam Room", "Library, floor 2", 10, true],
  ["Khwarizmi Room", "CS block, floor 1", 6, true],
  ["Turing Room", "CS block, floor 1", 4, true],
  ["Lovelace Room", "CS block, floor 2", 8, false],
  ["Hopper Room", "CS block, floor 2", 12, true],
  ["Sina Room", "Science block, floor 1", 6, true],
  ["Haytham Room", "Science block, floor 1", 4, true],
  ["Curie Room", "Science block, floor 2", 8, false],
  ["Edhi Room", "Student centre", 16, true],
  ["Faiz Room", "Student centre", 10, true],
  ["Quiet Pod", "Student centre", 2, true],
].map(([name, location, capacity, available], i) => ({
  id: `room-${i + 1}`, name, location, capacity, available, opensAt: "08:00", closesAt: "20:00",
}));

const bookings = [];

const app = express();
app.use(express.json());
app.use((req, res, next) => {
  const id = req.get("x-correlation-id") || crypto.randomUUID();
  res.set("x-correlation-id", id);
  res.on("finish", () =>
    console.log(JSON.stringify({ service: "booking-api", correlationId: id, method: req.method, path: req.originalUrl, status: res.statusCode })));
  next();
});

const fail = (res, status, message) => res.status(status).json({ error: { status, message } });

const requireRole = (role) => (req, res, next) => {
  let user;
  try {
    user = jwt.verify((req.get("authorization") || "").replace(/^Bearer /, ""), JWT_SECRET, { algorithms: ["HS256"] });
  } catch {
    return fail(res, 401, "Please log in first.");
  }
  if (user.role !== role) return fail(res, 403, `Only ${role} users can do this.`);
  req.user = user;
  next();
};

app.post("/api/v1/auth/login", (req, res) => {
  const { username, password } = req.body || {};
  const user = users.find((u) => u.username === username && u.password === password);
  if (!user) return fail(res, 401, "Wrong username or password.");
  const profile = { id: user.id, username: user.username, role: user.role };
  res.json({ accessToken: jwt.sign(profile, JWT_SECRET, { expiresIn: "8h" }), user: profile });
});

app.get("/api/v1/resources", (req, res) => {
  const page = Math.max(1, parseInt(req.query.page, 10) || 1);
  const limit = Math.min(50, Math.max(1, parseInt(req.query.limit, 10) || 6));
  const q = String(req.query.q || "").trim().toLowerCase();
  const found = resources.filter((r) => `${r.name} ${r.location}`.toLowerCase().includes(q));
  res.json({
    data: found.slice((page - 1) * limit, page * limit),
    meta: { page, limit, total: found.length, totalPages: Math.max(1, Math.ceil(found.length / limit)) },
  });
});

app.get("/api/v1/resources/:id", (req, res) => {
  const room = resources.find((r) => r.id === req.params.id);
  return room ? res.json({ data: room }) : fail(res, 404, "Study room not found.");
});

const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;
const isDate = (s) => typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s) &&
  !Number.isNaN(Date.parse(s)) && new Date(s).toISOString().startsWith(s);
const today = () => new Date().toLocaleDateString("en-CA", { timeZone: TIME_ZONE });

app.post("/api/v1/bookings", requireRole("student"), (req, res) => {
  const { resourceId, date, startTime, endTime } = req.body || {};
  const room = resources.find((r) => r.id === resourceId);
  if (!room) return fail(res, 422, "Choose a valid study room.");
  if (!isDate(date)) return fail(res, 422, "Date must be a real date (YYYY-MM-DD).");
  if (date < today()) return fail(res, 422, "Date cannot be in the past.");
  if (!TIME.test(startTime) || !TIME.test(endTime)) return fail(res, 422, "Times must be in HH:MM format.");
  if (startTime >= endTime) return fail(res, 422, "End time must be after start time.");
  if (startTime < room.opensAt || endTime > room.closesAt)
    return fail(res, 422, `${room.name} is open from ${room.opensAt} to ${room.closesAt}.`);
  if (!room.available) return fail(res, 422, `${room.name} is closed for booking.`);

  // Two slots overlap when each one starts before the other ends.
  const clash = bookings.find((b) =>
    b.resourceId === room.id && b.date === date && startTime < b.endTime && b.startTime < endTime);
  if (clash)
    return fail(res, 409, `${room.name} is already booked from ${clash.startTime} to ${clash.endTime} on ${date}. Choose another time.`);

  const booking = {
    id: crypto.randomUUID(), resourceId: room.id, resourceName: room.name, username: req.user.username,
    date, startTime, endTime, status: "pending", createdAt: new Date().toISOString(),
  };
  bookings.push(booking);
  res.status(201).json({ data: booking });
});

app.get("/api/v1/bookings/mine", requireRole("student"), (req, res) =>
  res.json({ data: bookings.filter((b) => b.username === req.user.username).reverse() }));

// Not in the exam's table: staff need a list to choose a booking from.
app.get("/api/v1/bookings", requireRole("staff"), (req, res) => res.json({ data: [...bookings].reverse() }));

app.patch("/api/v1/bookings/:id/status", requireRole("staff"), (req, res) => {
  const booking = bookings.find((b) => b.id === req.params.id);
  if (!booking) return fail(res, 404, "Booking not found.");
  const next = STATUSES.indexOf(req.body?.status);
  if (next === -1) return fail(res, 422, `Status must be one of: ${STATUSES.join(", ")}.`);
  if (next !== STATUSES.indexOf(booking.status) + 1)
    return fail(res, 409, `A ${booking.status} booking cannot be changed to ${req.body.status}.`);
  booking.status = STATUSES[next];
  res.json({ data: booking });
});

app.use((req, res) => fail(res, 404, "Not found."));
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") return fail(res, 400, "Request body is not valid JSON.");
  console.error(err);
  fail(res, 500, "Something went wrong.");
});

if (require.main === module) {
  const port = process.env.PORT || 4000;
  app.listen(port, () => console.log(`Booking API on http://localhost:${port}`));
}

module.exports = app;
