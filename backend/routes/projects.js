const express = require('express');
const router = express.Router();

const projects = [
  {
    id: 1,
    title: 'Ayurveda E-Commerce',
    description: 'Comprehensive wellness platform with health consultations, product marketplace, and personalized wellness plans.',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600',
    techStack: ['Angular', 'Node.js', 'MySQL'],
    liveUrl: '#',
    githubUrl: 'https://github.com/anandkasaudhan/ayurveda-app',
    featured: true,
  },
  {
    id: 2,
    title: 'LegalConnect Marketplace',
    description: 'A specialized platform connecting clients with legal professionals, featuring appointment booking and case tracking.',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600',
    techStack: ['.NET', 'Angular', 'SQL Server'],
    liveUrl: '#',
    githubUrl: 'https://github.com/anandkasaudhan/LegalConnect',
    featured: true,
  },
  {
    id: 3,
    title: 'Modern Dev Portfolio',
    description: 'Personal portfolio with dark mode, SEO optimization, and premium animations built with Angular 19.',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600',
    techStack: ['Angular 19', 'Tailwind', 'AOS'],
    liveUrl: '#',
    githubUrl: 'https://github.com/anandkasaudhan/my-portfolio',
    featured: true,
  },
];

router.get('/', (req, res) => {
  res.json({ success: true, data: projects });
});

router.get('/featured', (req, res) => {
  res.json({ success: true, data: projects.filter((p) => p.featured) });
});

module.exports = router;
