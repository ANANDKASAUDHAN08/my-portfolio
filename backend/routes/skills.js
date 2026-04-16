const express = require('express');
const router = express.Router();

const skills = [
  {
    category: 'Languages',
    icon: 'fa-code',
    items: [
      { name: 'C++', level: 85, icon: 'https://img.icons8.com/color/48/c-plus-plus-logo.png', description: 'Data Structures, Algorithms, OOP' },
      { name: 'Java', level: 75, icon: 'https://img.icons8.com/color/48/java-coffee-cup-logo.png', description: 'Core Java, OOP, Android' },
      { name: 'JavaScript', level: 88, icon: 'https://img.icons8.com/color/48/javascript.png', description: 'ES6+, Async, DOM' },
    ],
  },
  {
    category: 'Frontend',
    icon: 'fa-laptop',
    items: [
      { name: 'Angular', level: 82, icon: 'https://img.icons8.com/color/48/angularjs.png', description: 'Angular 17+, RxJS, Material' },
      { name: 'React', level: 70, icon: 'https://img.icons8.com/plasticine/48/react.png', description: 'React Hooks, Redux, React Router' },
      { name: 'HTML & CSS', level: 92, icon: 'https://img.icons8.com/color/48/html-5.png', description: 'HTML5, CSS3, SCSS, Bootstrap' },
    ],
  },
  {
    category: 'Backend & DB',
    icon: 'fa-database',
    items: [
      { name: 'Node.js', level: 80, icon: 'https://img.icons8.com/color/48/nodejs.png', description: 'Express, REST APIs, Middleware' },
      { name: 'MySQL', level: 75, icon: 'https://img.icons8.com/color/48/mysql-logo.png', description: 'Relational DB, Queries, Joins' },
      { name: 'MongoDB', level: 65, icon: 'https://img.icons8.com/color/48/mongodb.png', description: 'NoSQL, Mongoose, Aggregation' },
    ],
  },
];

router.get('/', (req, res) => {
  res.json({ success: true, data: skills });
});

module.exports = router;
