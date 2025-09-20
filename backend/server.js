// server.js
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// Import Routes
import userRoutes from "./routes/userRoutes.js";  
import dataRoutes from "./routes/dataRoutes.js";
import damRoutes from "./routes/damRoutes.js";
import waterUsageRoutes from "./routes/waterUsageRoutes.js";
import safetyRoutes from "./routes/safetyRoutes.js";
import sensorRoutes from "./routes/sensorRoutes.js";
import supportingInfoRoutes from "./routes/supportingInfoRoutes.js";
import featuresRoutes from "./routes/featuresRoutes.js";
import stateRoutes from "./routes/stateRoutes.js";

// Config
dotenv.config();
const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(cors());
app.use(express.json()); // For JSON requests
app.use("/uploads", express.static(path.join(__dirname, "uploads"))); // Static files

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.error("❌ MongoDB Error:", err));

// Routes
app.use("/api/users", userRoutes);
app.use("/api/data", dataRoutes);
app.use("/api/dams", damRoutes);
app.use("/api/water-usage", waterUsageRoutes);
app.use("/api/safety", safetyRoutes);
app.use("/api/sensors", sensorRoutes);
app.use("/api/supporting-info", supportingInfoRoutes);
app.use("/api/features", featuresRoutes);
app.use("/api/states", stateRoutes);

// Root Route
app.get("/", (req, res) => {
  res.send("🌊 River Management & Life Safety Backend is Running...");
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
