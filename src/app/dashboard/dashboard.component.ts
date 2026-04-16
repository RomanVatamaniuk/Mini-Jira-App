import { Component, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { AuthService } from '../auth/services/auth.service';
import { BoardComponent } from '../components/board/board.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [BoardComponent, MatCardModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  authService = inject(AuthService);
}