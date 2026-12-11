import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { LoggedInUser } from '../../models/user.model';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  user: LoggedInUser | null = null;
  accessDenied = false;

  constructor(private authService: AuthService, 
              private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.user = this.authService.getLoggedInUser();
    this.route.queryParams.subscribe(params => {
      this.accessDenied = params['denied'] === 'true';
    });
  }
}
