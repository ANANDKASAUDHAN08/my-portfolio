import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-why-me',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './why-me.html',
  styleUrl: './why-me.scss'
})
export class WhyMeComponent {
  reasons = [
    {
      icon: 'fa-bolt',
      title: 'Fast Delivery',
      desc: 'I respect deadlines. Most projects are delivered ahead of schedule with no compromise on quality.',
      color: 'from-yellow-500 to-orange-500',
    },
    {
      icon: 'fa-code',
      title: 'Clean, Maintainable Code',
      desc: 'Every line is written with readability and scalability in mind — so your project grows with you.',
      color: 'from-brand-300 to-brand-200',
    },
    {
      icon: 'fa-mobile',
      title: 'Mobile-First & Responsive',
      desc: 'Every UI I build looks and works perfectly across all screen sizes — phones, tablets, and desktops.',
      color: 'from-blue-500 to-cyan-400',
    },
    {
      icon: 'fa-comments',
      title: 'Great Communication',
      desc: 'Daily updates, transparent progress reports, and always available on WhatsApp/email.',
      color: 'from-green-500 to-teal-400',
    },
    {
      icon: 'fa-inr',
      title: 'Competitive Pricing',
      desc: 'High-quality work at student-friendly rates. You get senior-level thinking at a junior-level price.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: 'fa-wrench',
      title: 'Post-Launch Support',
      desc: 'I don\'t disappear after delivery. Free bug-fix support for 2 weeks post-launch on every project.',
      color: 'from-red-500 to-rose-400',
    },
  ];

  process = [
    { step: '01', title: 'Discovery Call', desc: 'We discuss your project, goals, and budget — free of charge.' },
    { step: '02', title: 'Proposal & Timeline', desc: 'I deliver a clear proposal with scope, cost, and milestones.' },
    { step: '03', title: 'Build & Update', desc: 'Daily progress updates keep you in the loop throughout.' },
    { step: '04', title: 'Review & Deliver', desc: 'You review and request revisions. Final delivery on time.' },
  ];
}
