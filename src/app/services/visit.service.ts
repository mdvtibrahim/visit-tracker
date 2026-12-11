import { Injectable } from '@angular/core';
import { AuthService } from './auth.service';
import { Visit } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class VisitService {

  private key = 'pageVisits';
  constructor(private auth: AuthService) { }

  addVisit(url: string) {
    const user = this.auth.getLoggedInUser();
    if (!user || user.role !== 'member') {
      return;
    }

    let page = url.split('?')[0].replace('/', '');
    if (page === '') page = 'home';

        const visits = this.getVisits();
        visits.push({
          username: user.username,
          page: page,
          time: new Date().toISOString()
        });

    localStorage.setItem(this.key, JSON.stringify(visits));
  }

  getVisits(): Visit[] {
    const data = localStorage.getItem(this.key);
    if (data) {
      return JSON.parse(data);
    }

    return [];
  }

  getVisitsByUser(username: string) {
    return this.getVisits().filter(v => v.username === username);
  }
  clearVisits() {
    localStorage.removeItem(this.key);
  }
}
