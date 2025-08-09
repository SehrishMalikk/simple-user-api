// src/index.ts
import express from "express";
// ✅ Just this
import cors from "cors";
import dotenv from "dotenv";
import userRoutes from "./routes/user.routes";


dotenv.config(); // loads .env into process.env

const app = express();

// Middlewares
app.use(cors()); // allow cross-origin calls (useful for front-end dev)
app.use(express.json()); // parse JSON body automatically

// Routes
app.use("/api/users", userRoutes);

// Health check
app.get("/", (req, res) => {
  res.json({ message: "Server is running. Use POST /api/users/register" });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
