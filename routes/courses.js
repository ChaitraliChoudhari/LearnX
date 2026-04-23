const express = require('express');
const router = express.Router();
const Course = require('../models/Course');
const Progress = require('../models/Progress');
const auth = require('../middleware/auth');

// GET /api/courses (Available Courses)
router.get('/', async (req, res) => {
    try {
        const courses = await Course.find();
        res.json(courses);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// GET /api/courses/mycourses (Enrolled Courses with Progress)
router.get('/mycourses', auth, async (req, res) => {
    try {
        const progresses = await Progress.find({ user: req.user.id });
        const enrolledCourseIds = progresses.map(p => p.courseId);
        const coursesInfo = await Course.find({ id: { $in: enrolledCourseIds } });
        
        // Merge progress data with course info
        const result = progresses.map(p => {
            let info = coursesInfo.find(c => c.id === p.courseId);
            return {
                ...info._doc,
                tasks: p.tasks, 
                quizAttempted: p.quizAttempted,
                quizPassed: p.quizPassed,
                answers: p.answers,
                score: p.score
            };
        });

        res.json(result);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// POST /api/courses/enroll
router.post('/enroll', auth, async (req, res) => {
    try {
        const { courseId } = req.body;
        
        let progress = await Progress.findOne({ user: req.user.id, courseId });
        if (progress) {
            return res.status(400).json({ msg: 'Already enrolled' });
        }

        const course = await Course.findOne({ id: courseId });
        if (!course) {
            return res.status(404).json({ msg: 'Course not found' });
        }

        progress = new Progress({
            user: req.user.id,
            courseId,
            tasks: course.tasks.map(t => ({ title: t.title, done: false, video: t.video })),
            answers: [],
            score: 0
        });

        await progress.save();
        res.json(progress);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

module.exports = router;
