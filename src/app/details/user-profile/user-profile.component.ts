import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { AuthService } from '../../auth/services/auth.service';
import { DeleteModalComponent } from '../../ui/delete-modal/delete-modal.component';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [CommonModule, MatCardModule, RouterModule, MatButtonModule, MatDialogModule],
  templateUrl:'./user-profile.component.html',
  styleUrl: './user-profile.component.css'
})
export class UserProfileComponent {
  public authService = inject(AuthService);
  private dialog = inject(MatDialog);

  confirmDelete() {
    const dialogRef = this.dialog.open(DeleteModalComponent, {
      width: '400px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        const email = this.authService.currentUser()?.email;
        if (email) {
          this.authService.deleteUser(email);
        }
      }
    });
  }
}