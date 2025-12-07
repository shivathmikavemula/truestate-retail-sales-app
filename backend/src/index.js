import express from "express";
import cors from "cors";
import salesRouter from "./routes/salesRoutes.js";
import filtersRouter from "./routes/filterRoutes.js";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.use("/api/sales", salesRouter);
app.use("/api/filters", filtersRouter);

app.get("/", (req, res) => {
  res.json({ message: "Retail Sales Management API is running" });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
