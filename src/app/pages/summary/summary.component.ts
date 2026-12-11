import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { VisitService } from '../../services/visit.service';
import { Visit } from '../../models/user.model';

interface UserSummary {
  username: string;
  count: number;
  lastVisit: string | null;
  visits: Visit[];
}

@Component({
  selector: 'app-summary',
  standalone: false,
  templateUrl: './summary.component.html',
  styleUrls: ['./summary.component.css']
})
export class SummaryComponent implements OnInit {

  summary: UserSummary[] = [];
  selectedUser = '';

  constructor(private authService: AuthService, 
              private visitService: VisitService) { }

  ngOnInit(): void {
    this.loadSummary();
  }
    loadSummary() {
      const members = this.authService.getUsers().filter(u => u.role === 'member');

      this.summary = members.map(m => {
        const visits = this.visitService.getVisitsByUser(m.username);
          return {
            username: m.username,
            count: visits.length,
            lastVisit: visits.length ? visits[visits.length - 1].time : null,
            visits: visits.slice().reverse()
          };
      });
    }

  toggleDetails(username: string) {
    this.selectedUser = this.selectedUser === username ? '' : username;
  }

  clearVisits() {
    if (confirm('Are you sure you want to clear all visit data?')) {
      this.visitService.clearVisits();
      this.selectedUser = '';
      this.loadSummary();
    }
  }
  
}
