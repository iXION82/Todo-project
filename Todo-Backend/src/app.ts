import express from "express";
import healthRoute from "./routes/health.route.js";
import cors from "cors";
const app = express();
app.use(cors());
app.use(express.json());
app.use("/api", healthRoute);
export default app;
