const express = require('express');
const router = express.Router();
const Progress = require('../models/Progress');
const auth = require('../middleware/auth');

// GET /api/analytics
router.get('/', auth, async (req, res) => {
    try {
        const progresses = await Progress.find({ user: req.user.id });
        const completedCourses = progresses.filter(p => p.quizPassed).length;
        const ongoingCourses = progresses.length - completedCourses;
        res.json({ completedCourses, ongoingCourses });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// GET /api/profile
router.get('/profile', auth, async (req, res) => {
    try {
        const progresses = await Progress.find({ user: req.user.id });
        const enrolledCourses = progresses.length;
        const completedCourses = progresses.filter(p => p.quizPassed).length;
        
        let totalScore = 0;
        let totalQ = 0;
        
        for (let p of progresses) {
            if (p.quizAttempted) {
                totalScore += p.score;
                let course = await require('../models/Course').findOne({ id: p.courseId });
                totalQ += course.quiz.length;
            }
        }
        
        let avgQuizScore = totalQ > 0 ? Math.round((totalScore / totalQ) * 100) : 0;
        
        res.json({ enrolledCourses, completedCourses, avgQuizScore });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

module.exports = router;
