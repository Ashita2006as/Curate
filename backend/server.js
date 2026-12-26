import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "Welcome to CURATE API!",
        status: "Server is running successfully."
    });
});

app.get("/api/health", (req, res) => {
    res.json({
        status: "Healthy",
        application: "CURATE"
    });
});

app.listen(PORT, () => {
    console.log(`CURATE server running on port ${PORT}`);
});
