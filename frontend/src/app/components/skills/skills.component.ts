import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { SkillCategory, Skill } from '../../models/portfolio.models';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss'
})
export class SkillsComponent implements OnInit {
  private api = inject(ApiService);

  categories: SkillCategory[] = [];
  activeCategory = 0;
  selectedSkill: Skill | null = null;
  animating = false;

  // fallback data if API is down
  fallback: SkillCategory[] = [
    {
      category: 'Languages',
      icon: 'fa-code',
      items: [
        { name: 'C++', level: 85, icon: 'https://img.icons8.com/color/48/c-plus-plus-logo.png', description: 'Data Structures, Algorithms, OOP' },
        { name: 'Java', level: 75, icon: 'https://img.icons8.com/color/48/java-coffee-cup-logo.png', description: 'Core Java, OOP, Android' },
        { name: 'JavaScript', level: 88, icon: 'https://img.icons8.com/color/48/javascript.png', description: 'ES6+, Async, DOM Manipulation' },
      ],
    },
    {
      category: 'Frontend',
      icon: 'fa-laptop',
      items: [
        { name: 'Angular', level: 82, icon: 'https://img.icons8.com/color/48/angularjs.png', description: 'Angular 19, RxJS, Signals, Material' },
        { name: 'React', level: 70, icon: 'https://img.icons8.com/plasticine/48/react.png', description: 'React Hooks, Redux, Router' },
        { name: 'HTML & CSS', level: 92, icon: 'https://img.icons8.com/color/48/html-5.png', description: 'HTML5, CSS3, SCSS, Bootstrap' },
      ],
    },
    {
      category: 'Backend & DB',
      icon: 'fa-database',
      items: [
        { name: 'Node.js', level: 80, icon: 'https://img.icons8.com/color/48/nodejs.png', description: 'Express, REST APIs, JWT Auth' },
        { name: 'MySQL', level: 75, icon: 'https://img.icons8.com/color/48/mysql-logo.png', description: 'Relational DB, Queries, Joins' },
        { name: 'MongoDB', level: 65, icon: 'https://img.icons8.com/color/48/mongodb.png', description: 'NoSQL, Mongoose, Aggregation' },
      ],
    },
  ];

  ngOnInit() {
    this.api.getSkills().subscribe({
      next: res => this.categories = res.data ?? this.fallback,
      error: () => this.categories = this.fallback,
    });
  }

  get currentCategory(): SkillCategory {
    return this.categories[this.activeCategory];
  }

  switchCategory(index: number) {
    if (index === this.activeCategory) return;
    this.animating = true;
    setTimeout(() => {
      this.activeCategory = index;
      this.selectedSkill = null;
      this.animating = false;
    }, 250);
  }

  selectSkill(skill: Skill) {
    this.selectedSkill = this.selectedSkill?.name === skill.name ? null : skill;
  }
}
