const mongoose = require('mongoose');

const CourseSchema = new mongoose.Schema({
    id: { type: Number, required: true },
    name: { type: String, required: true },
    instructor: { type: String, required: true },
    quiz: [
        {
            q: { type: String, required: true },
            options: [{ type: String, required: true }],
            ans: { type: Number, required: true }
        }
    ],
    tasks: [
        {
            title: { type: String },
            done: { type: Boolean, default: false },
            video: { type: String }
        }
    ]
});

module.exports = mongoose.model('Course', CourseSchema);
