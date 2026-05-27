const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const helmet = require("helmet");

// MUST be FIRST
dotenv.config();

//const { connectDB } = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());
app.use(helmet());

// DB connect AFTER env loads
//connectDB();

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/cdr", require("./routes/cdrRoutes"));
app.use("/api/analytics", require("./routes/analyticsRoutes"));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});