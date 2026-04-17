import express from "express";
import authRoutes from "./routes/auth";
import jobRoutes from "./routes/jobs";

import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/jobs", jobRoutes);

app.listen(3000, () => {
  console.log("server running ");
});
