const express = require('express');
const router = express.Router();
const Progress = require('../models/Progress');
const auth = require('../middleware/auth');

// POST /api/progress/task
router.post('/task', auth, async (req, res) => {
    const { courseId, taskIndex } = req.body;
    try {
        let progress = await Progress.findOne({ user: req.user.id, courseId });
        if (!progress) {
            return res.status(404).json({ msg: 'Not enrolled in this course' });
        }

        progress.tasks[taskIndex].done = !progress.tasks[taskIndex].done;
        await progress.save();
        res.json(progress);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// POST /api/progress/submit-quiz
router.post('/submit-quiz', auth, async (req, res) => {
    const { courseId, answers, score } = req.body;
    try {
        let progress = await Progress.findOne({ user: req.user.id, courseId });
        if (!progress) {
            return res.status(404).json({ msg: 'Not enrolled in this course' });
        }

        progress.answers = answers;
        progress.score = score;
        progress.quizAttempted = true;
        
        let course = await require('../models/Course').findOne({ id: courseId });
        progress.quizPassed = (score === course.quiz.length);

        await progress.save();
        res.json(progress);

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

module.exports = router;
