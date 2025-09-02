const dotenv = require("dotenv");
dotenv.config();
const authmiddleware = require("./middlewares/authmiddleware")
// const authRoutes = require("./routes/authRoutes");
const connectDB = require("./config/db");
const app = require("./app");

// Connect to DB
connectDB();

// Routes (make sure to mount before listen)
const route = require("./routes/authroutes.js");
app.use("/api/auth", route);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(` Server running on port ${PORT}`);
});
