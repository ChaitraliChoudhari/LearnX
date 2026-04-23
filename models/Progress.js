const mongoose = require('mongoose');

const ProgressSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    courseId: {
        type: Number,
        required: true
    },
    tasks: [
        {
            title: { type: String },
            done: { type: Boolean, default: false },
            video: { type: String }
        }
    ],
    quizAttempted: { type: Boolean, default: false },
    quizPassed: { type: Boolean, default: false },
    answers: [{ type: Number }],
    score: { type: Number, default: 0 }
});

module.exports = mongoose.model('Progress', ProgressSchema);
