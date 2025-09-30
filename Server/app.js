const express = require("express");
const app = express();
const cors = require("cors");
const dotenv = require("dotenv");

// STEP 1: Load environment variables FIRST
// Isko hamesha dusre custom imports (jaise db connection) se pehle hona chahiye
dotenv.config();

// STEP 2: Now that .env is loaded, you can import files that use it
const { connectDb } = require("./config/db");
const errorHandler = require("./utils/errorHandler");
const ExpressError = require("./utils/ExpressError");

const PORT = process.env.PORT || 8080; // Use port from .env or default to 8080

// Connect to Db
connectDb()
  .then(() => console.log(`Connected to Db`))
  .catch((err) => {
    console.log("----DATABASE CONNECTION ERROR----");
    console.log(err);
  });

// Routes
const taskRoutes = require("./routes/taskRoutes");
const goalRoutes = require("./routes/goalRoutes");
const authRoutes = require("./routes/authRoutes");
const profileRoutes = require("./routes/profileRoutes");
const focusRoutes = require("./routes/focusRoutes");

app.use(express.json());

// Dynamic CORS based on environment
const corsOptions = {
  origin: process.env.NODE_ENV === "production"
    ? "https://TaskHive-ygwq.onrender.com"  // Production deployed URL
    : "http://localhost:5173",             // Local development URL
  methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
};

app.use(cors(corsOptions));

// API Routes
app.use("/api/tasks", taskRoutes);
app.use("/api/goals", goalRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/focus", focusRoutes);

// 404 Route Handler
app.use((req, res, next) => {
  next(new ExpressError(404, `Route ${req.originalUrl} not found`));
});

// Error Handling Middleware
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is listening on PORT ${PORT}`);
});
