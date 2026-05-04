import express from "express";
import cors from "cors";
import careerRoutes from "./routes/careerRoutes.js";
import nationRoutes from "./routes/nationRoutes.js";

const app = express();
const port = Number(process.env.PORT) || 4000;

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api", careerRoutes);
app.use("/api", nationRoutes);

app.listen(port, () => {
  console.log(`Career sim backend listening on ${port}`);
});
