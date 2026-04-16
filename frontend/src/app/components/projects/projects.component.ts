import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { Project } from '../../models/portfolio.models';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent implements OnInit {
  private api = inject(ApiService);

  projects: Project[] = [];

  fallback: Project[] = [
    { id: 1, title: 'Ayurveda E-Commerce', description: 'Comprehensive wellness platform with health consultations, product marketplace, and personalized wellness plans.', image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600', techStack: ['Angular', 'Node.js', 'MySQL'], liveUrl: '#', githubUrl: 'https://github.com/anandkasaudhan/ayurveda-app', featured: true },
    { id: 2, title: 'LegalConnect Marketplace', description: 'A specialized platform connecting clients with legal professionals, featuring appointment booking and case tracking.', image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600', techStack: ['.NET', 'Angular', 'SQL Server'], liveUrl: '#', githubUrl: 'https://github.com/anandkasaudhan/LegalConnect', featured: true },
    { id: 3, title: 'Modern Dev Portfolio', description: 'Personal portfolio with dark mode, SEO optimization, and premium animations built with Angular 19.', image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600', techStack: ['Angular 19', 'Tailwind', 'AOS'], liveUrl: '#', githubUrl: 'https://github.com/anandkasaudhan/my-portfolio', featured: true },
  ];

  ngOnInit() {
    this.api.getProjects().subscribe({
      next: res => this.projects = res.data ?? this.fallback,
      error: () => this.projects = this.fallback,
    });
  }
}
