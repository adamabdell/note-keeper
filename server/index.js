import express from "express";
import cors from "cors";
import "dotenv/config";
import noteRoutes from "./routes/noteRoutes.js"

const app = express();
app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173"
}));           // allow requests from the React app
app.use(express.json());   // read JSON request bodies

app.get("/api/health", (req, res) => res.json({ ok: true }));
app.use("/api/notes", noteRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));