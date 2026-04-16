import { Component, OnInit, ElementRef, ViewChildren, QueryList } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-stats',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stats.component.html',
  styleUrl: './stats.component.scss'
})
export class StatsComponent implements OnInit {
  stats = [
    { icon: 'fa-code', value: 0, target: 8, suffix: '+', label: 'Projects Built' },
    { icon: 'fa-laptop', value: 0, target: 12, suffix: '+', label: 'Technologies' },
    { icon: 'fa-coffee', value: 0, target: 500, suffix: '+', label: 'Hours Coding' },
    { icon: 'fa-graduation-cap', value: 0, target: 2, suffix: '+', label: 'Years Learning' },
  ];

  ngOnInit() {
    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        this.animateCounters();
        observer.disconnect();
      }
    }, { threshold: 0.3 });

    const el = document.querySelector('.stats-section');
    if (el) observer.observe(el);
  }

  animateCounters() {
    this.stats.forEach(stat => {
      const duration = 2000;
      const step = Math.ceil(stat.target / (duration / 16));
      const interval = setInterval(() => {
        stat.value = Math.min(stat.value + step, stat.target);
        if (stat.value >= stat.target) clearInterval(interval);
      }, 16);
    });
  }
}
