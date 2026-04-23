const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const Course = require('./models/Course');

const availableCourses = [
  {
    id: 1,
    name: "UI/UX Design",
    instructor: "Infosys",
    quiz: [
      { q: "What does UI stand for?", options: ["User Interface", "Universal Input"], ans: 0 },
      { q: "UX focuses on?", options: ["Design", "User Experience"], ans: 1 }
    ],
    tasks: [{title: "Intro", done: false, video: "https://www.w3schools.com/html/mov_bbb.mp4"}, {title: "Basics", done: false, video: "https://www.w3schools.com/html/mov_bbb.mp4"}, {title: "Advanced", done: false, video: "https://www.w3schools.com/html/mov_bbb.mp4"}]
  },
  {
    id: 2,
    name: "Web Development",
    instructor: "Udemy",
    quiz: [
      { q: "HTML is used for?", options: ["Structure", "Styling"], ans: 0 },
      { q: "CSS is used for?", options: ["Logic", "Styling"], ans: 1 }
    ],
    tasks: [{title: "Intro", done: false, video: "https://www.w3schools.com/html/mov_bbb.mp4"}, {title: "Basics", done: false, video: "https://www.w3schools.com/html/mov_bbb.mp4"}, {title: "Advanced", done: false, video: "https://www.w3schools.com/html/mov_bbb.mp4"}]
  },
  {
    id: 3,
    name: "Python Programming",
    instructor: "Coursera",
    quiz: [
      { q: "Python is a?", options: ["Programming Language", "Database"], ans: 0 },
      { q: "Indentation in Python is?", options: ["Optional", "Mandatory"], ans: 1 }
    ],
    tasks: [{title: "Intro", done: false, video: "https://www.w3schools.com/html/mov_bbb.mp4"}, {title: "Basics", done: false, video: "https://www.w3schools.com/html/mov_bbb.mp4"}, {title: "Advanced", done: false, video: "https://www.w3schools.com/html/mov_bbb.mp4"}]
  },
  {
    id: 4,
    name: "Data Structures",
    instructor: "GeeksforGeeks",
    quiz: [
      { q: "Stack follows?", options: ["FIFO", "LIFO"], ans: 1 },
      { q: "Queue follows?", options: ["FIFO", "LIFO"], ans: 0 }
    ],
    tasks: [{title: "Intro", done: false, video: "https://www.w3schools.com/html/mov_bbb.mp4"}, {title: "Basics", done: false, video: "https://www.w3schools.com/html/mov_bbb.mp4"}, {title: "Advanced", done: false, video: "https://www.w3schools.com/html/mov_bbb.mp4"}]
  },
  {
    id: 5,
    name: "Machine Learning",
    instructor: "Google",
    quiz: [
      { q: "ML is part of?", options: ["AI", "Networking"], ans: 0 },
      { q: "Supervised learning uses?", options: ["Labels", "Random Data"], ans: 0 }
    ],
    tasks: [{title: "Intro", done: false, video: "https://www.w3schools.com/html/mov_bbb.mp4"}, {title: "Basics", done: false, video: "https://www.w3schools.com/html/mov_bbb.mp4"}, {title: "Advanced", done: false, video: "https://www.w3schools.com/html/mov_bbb.mp4"}]
  },
  {
    id: 6,
    name: "Cyber Security",
    instructor: "Cisco",
    quiz: [
      { q: "Firewall is used for?", options: ["Protection", "Gaming"], ans: 0 },
      { q: "Phishing is?", options: ["Attack", "Software"], ans: 0 }
    ],
    tasks: [{title: "Intro", done: false, video: "https://www.w3schools.com/html/mov_bbb.mp4"}, {title: "Basics", done: false, video: "https://www.w3schools.com/html/mov_bbb.mp4"}, {title: "Advanced", done: false, video: "https://www.w3schools.com/html/mov_bbb.mp4"}]
  },
  {
    id: 7,
    name: "App Development",
    instructor: "Android Studio",
    quiz: [
      { q: "Android apps are built using?", options: ["Java/Kotlin", "HTML"], ans: 0 },
      { q: "APK stands for?", options: ["Android Package", "App Kernel"], ans: 0 }
    ],
    tasks: [{title: "Intro", done: false, video: "https://www.w3schools.com/html/mov_bbb.mp4"}, {title: "Basics", done: false, video: "https://www.w3schools.com/html/mov_bbb.mp4"}, {title: "Advanced", done: false, video: "https://www.w3schools.com/html/mov_bbb.mp4"}]
  }
];

console.log('Attempting to connect to MongoDB for seeding... URI:', process.env.MONGO_URI ? 'Loaded' : 'Missing');
mongoose.connect(process.env.MONGO_URI).then(async (conn) => {
    console.log(`MongoDB Connected successfully: ${conn.connection.host}`);
    await Course.deleteMany();
    await Course.insertMany(availableCourses);
    console.log("Database Seeded Successfully!");
    process.exit();
}).catch(err => {
    console.error('Error connecting to MongoDB during seeding:', err.message);
    console.error('Full Error Details:', err);
    process.exit(1);
});
