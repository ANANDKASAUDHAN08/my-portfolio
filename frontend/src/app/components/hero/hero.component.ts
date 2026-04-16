import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss'
})
export class HeroComponent implements OnInit, OnDestroy {
  displayedText = '';
  roles = ['Full Stack Developer', 'Angular Developer', 'Node.js Developer', 'Freelance Developer', 'Open to Full-Time'];
  private roleIndex = 0;
  private charIndex = 0;
  private isDeleting = false;
  private timer: any;

  ngOnInit() { this.type(); }

  type() {
    const current = this.roles[this.roleIndex];
    if (this.isDeleting) {
      this.displayedText = current.substring(0, this.charIndex - 1);
      this.charIndex--;
    } else {
      this.displayedText = current.substring(0, this.charIndex + 1);
      this.charIndex++;
    }
    let speed = this.isDeleting ? 60 : 100;
    if (!this.isDeleting && this.charIndex === current.length) {
      speed = 2000;
      this.isDeleting = true;
    } else if (this.isDeleting && this.charIndex === 0) {
      this.isDeleting = false;
      this.roleIndex = (this.roleIndex + 1) % this.roles.length;
      speed = 400;
    }
    this.timer = setTimeout(() => this.type(), speed);
  }

  scrollToContact() {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  }

  scrollToProjects() {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
  }

  ngOnDestroy() { clearTimeout(this.timer); }
}
