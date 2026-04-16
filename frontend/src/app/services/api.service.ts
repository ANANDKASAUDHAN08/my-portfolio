import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { ApiResponse, ContactForm, Project, SkillCategory } from '../models/portfolio.models';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private base = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getProjects(): Observable<ApiResponse<Project[]>> {
    return this.http.get<ApiResponse<Project[]>>(`${this.base}/projects`);
  }

  getSkills(): Observable<ApiResponse<SkillCategory[]>> {
    return this.http.get<ApiResponse<SkillCategory[]>>(`${this.base}/skills`);
  }

  sendContact(form: ContactForm): Observable<ApiResponse<null>> {
    return this.http.post<ApiResponse<null>>(`${this.base}/contact`, form);
  }
}
