const mongoose = require("mongoose");

const bugSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
        minlength: 1
    },
    description: {
        type: String,
        required: true,
        trim: true,
        minlength: 1
    },
    priority: {
        type: String,
        required: true,
        enum: ["Low", "Medium", "High", "Critical"]
    },
    category: {
        type: String,
        required: true,
        enum: ["UI", "Backend", "Database", "Security"]
    },
    status: {
        type: String,
        default: "Open",
        enum: ["Open", "In Progress", "Resolved"]
    }
});

module.exports = mongoose.model("Bug", bugSchema);