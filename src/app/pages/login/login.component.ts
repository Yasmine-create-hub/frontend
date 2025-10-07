import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { TokenStorageService } from '../../services/token-storage.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  form!: FormGroup;
  showPassword = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authService: AuthService,
   private  storageService :TokenStorageService
  ) {}

  ngOnInit(): void {
    
    this.form = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
    });

   
    this.form.reset();
    this.authService.logout();
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  onLogin(): void {
    if (this.form.valid) {
      const { username, password } = this.form.value;

      this.authService.login(username, password).subscribe({
        next: (res) => {
        
          this.authService.saveUser(res);
          
                  this.storageService.saveAccessToken(res.accessToken);



          this.router.navigate(['/dashboard']);
        },
        error: () => {
          this.errorMessage = 'Nom d’utilisateur ou mot de passe incorrect';
        }
      });
    } else {
     
      this.form.markAllAsTouched();
    }
  }
}
