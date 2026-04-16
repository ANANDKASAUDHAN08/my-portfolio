import { Component } from '@angular/core';

@Component({
  selector: 'app-expertise',
  standalone: true,
  imports: [],
  templateUrl: './expertise.component.html',
  styleUrl: './expertise.component.scss'
})
export class ExpertiseComponent {
  services = [
    {
      icon: 'fa-laptop',
      title: 'Web Design & UI/UX',
      desc: 'Crafting pixel-perfect, responsive interfaces with modern aesthetics — Angular, HTML/CSS, animations.',
      badge: 'Starting ₹3,000',
      time: '3–7 days',
    },
    {
      icon: 'fa-cogs',
      title: 'Full Stack Development',
      desc: 'End-to-end web apps with Angular frontend + Node.js & MySQL backend. REST APIs, auth, dashboards.',
      badge: 'Starting ₹8,000',
      time: '1–3 weeks',
    },
    {
      icon: 'fa-mobile',
      title: 'Android Development',
      desc: 'Native Android apps using Java with clean architecture, intuitive UX, and Google Play readiness.',
      badge: 'Starting ₹10,000',
      time: '2–4 weeks',
    },
    {
      icon: 'fa-database',
      title: 'Backend & API Dev',
      desc: 'Scalable REST APIs with Node.js + Express + MySQL. Authentication, CRUD, and third-party integrations.',
      badge: 'Starting ₹5,000',
      time: '3–7 days',
    },
    {
      icon: 'fa-refresh',
      title: 'Website Revamp',
      desc: 'Transform your outdated site into a modern, responsive experience that converts visitors into clients.',
      badge: 'Starting ₹4,000',
      time: '1–2 weeks',
    },
    {
      icon: 'fa-comments',
      title: 'Free Consultation',
      desc: 'Not sure what you need? Let\'s have a free 30-min call to discuss your project, scope, and budget.',
      badge: 'Free — 30 min',
      time: 'Book anytime',
    },
  ];
}
