require("dotenv").config({
    path: "/home/anangy/mk-cloud/backend/.env"
});

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 3000;

const taskRoutes = require("./routes/taskRoutes");

app.use("/tasks", taskRoutes);

app.get("/", (req, res) => {
    res.send("Task Management API");
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server berjalan pada port ${PORT}`);
});
