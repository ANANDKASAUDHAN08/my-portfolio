import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-timeline',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './timeline.html',
  styleUrl: './timeline.scss'
})
export class TimelineComponent {
  milestones = [
    {
      year: '2022',
      icon: 'fa-graduation-cap',
      title: 'Started B.Tech CSE',
      subtitle: 'Greater Noida Institute of Technology',
      desc: 'Began my Computer Science & Engineering degree. Fell in love with programming and problem-solving.',
      side: 'left',
    },
    {
      year: '2023',
      icon: 'fa-code',
      title: 'Frontend Development',
      subtitle: 'Self-taught — HTML, CSS, JavaScript, Angular',
      desc: 'Mastered Angular framework, responsive design, and modern CSS. Built my first real web projects.',
      side: 'right',
    },
    {
      year: '2024',
      icon: 'fa-server',
      title: 'Full Stack Development',
      subtitle: 'Node.js, Express, MySQL, REST APIs',
      desc: 'Extended my skills to backend development. Built complete CRUD apps with authentication and APIs.',
      side: 'left',
    },
    {
      year: '2025',
      icon: 'fa-mobile',
      title: 'Android Development',
      subtitle: 'Java, Android Studio',
      desc: 'Explored mobile development, building Android apps with clean architecture and intuitive UX.',
      side: 'right',
    },
    {
      year: '2026',
      icon: 'fa-rocket',
      title: 'Open to Work — Now!',
      subtitle: 'Freelance & Full-Time Opportunities',
      desc: 'Actively taking freelance projects and open to full-time roles. Ready to build something great together!',
      side: 'left',
      highlight: true,
    },
  ];
}
