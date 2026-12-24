import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import clothingRoutes from "./routes/clothing";

dotenv.config();

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.use("/api/clothing", clothingRoutes);
app.get("/", (req, res) => {
  res.send("Veyra's backend is running");
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
