const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
console.log("DEVTRACK LATEST SERVER LOADED");

const allowedOrigin = process.env.FRONTEND_URL || "http://localhost:5173";
app.use(cors({ origin: allowedOrigin }));
app.use(express.json());
app.use((req, res, next) => {
    console.log("Incoming request:", req.method, req.url);
    next();
});

const Bug = require("./models/Bug");

app.get("/", (req, res) => {
    res.send("DevTrack Backend is Running!");
});
app.post("/api/bugs", async (req, res) => {
    try {
        const newBug = new Bug(req.body);
        const savedBug = await newBug.save();

        res.status(201).json(savedBug);
    } catch (error) {
        if (error instanceof mongoose.Error.ValidationError) {
            return res.status(400).json({ message: error.message });
        }

        res.status(500).json({ message: "Failed to create bug" });
    }
});
app.get("/api/bugs", async (req, res) => {
    try {
        console.log("GET BUGS API CALLED");
        const bugs = await Bug.find();
        res.json(bugs);
    } catch (error) {
        res.status(500).json({ message: "Failed to retrieve bugs" });
    }
});
app.put("/api/bugs/:id", async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ message: "Invalid bug ID" });
        }

        const updatedBug = await Bug.findByIdAndUpdate(
            req.params.id,
            { status: req.body.status },
            { new: true, runValidators: true }
        );

        if (!updatedBug) {
            return res.status(404).json({ message: "Bug not found" });
        }

        res.json(updatedBug);
    } catch (error) {
        if (
            error instanceof mongoose.Error.ValidationError ||
            error instanceof mongoose.Error.CastError
        ) {
            return res.status(400).json({ message: error.message });
        }

        res.status(500).json({ message: "Failed to update bug" });
    }
});
app.delete("/api/bugs/:id", async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ message: "Invalid bug ID" });
        }

        const deletedBug = await Bug.findByIdAndDelete(req.params.id);

        if (!deletedBug) {
            return res.status(404).json({ message: "Bug not found" });
        }

        res.json({ message: "Bug deleted successfully" });
    } catch (error) {
        if (error instanceof mongoose.Error.CastError) {
            return res.status(400).json({ message: "Invalid bug ID" });
        }

        res.status(500).json({ message: "Failed to delete bug" });
    }
});

console.log("REGISTERED ROUTES:");
app.router.stack.forEach((route) => {
    if (route.route) {
        console.log(
            Object.keys(route.route.methods),
            route.route.path
        );
    }
});

const PORT = process.env.PORT || 5000;

async function startServer() {
    if (!process.env.MONGO_URI) {
        console.error("MongoDB connection failed: MONGO_URI is not configured.");
        process.exitCode = 1;
        return;
    }

    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Connected Successfully");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("MongoDB connection failed. Check MONGO_URI and database availability.");
        process.exitCode = 1;
    }
}

startServer();
