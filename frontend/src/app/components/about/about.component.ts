import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {
  downloadCV() {
    // Replace with actual CV link
    window.open('assets/cv/Anand_Kasaudhan_CV.pdf', '_blank');
  }
}
