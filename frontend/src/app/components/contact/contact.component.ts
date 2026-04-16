import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { ContactForm } from '../../models/portfolio.models';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  private api = inject(ApiService);

  form: ContactForm = { name: '', email: '', subject: '', message: '' };
  loading = false;
  toast: { msg: string; type: 'success' | 'error' } | null = null;

  submit() {
    if (!this.form.name || !this.form.email || !this.form.message) {
      this.showToast('Please fill in all required fields.', 'error');
      return;
    }
    this.loading = true;
    this.api.sendContact(this.form).subscribe({
      next: res => {
        this.showToast(res.message ?? 'Message sent! I will get back to you.', 'success');
        this.form = { name: '', email: '', subject: '', message: '' };
        this.loading = false;
      },
      error: () => {
        this.showToast('Could not send message. Please try emailing directly.', 'error');
        this.loading = false;
      }
    });
  }

  showToast(msg: string, type: 'success' | 'error') {
    this.toast = { msg, type };
    setTimeout(() => this.toast = null, 5000);
  }
}
