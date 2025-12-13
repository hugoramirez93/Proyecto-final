import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { Router } from "@angular/router";

@Component({
  selector: "app-auth",
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: "./auth.component.html",
})
export class AuthComponent {
  isLoginMode = true;
  authData = {
    email: "",
    nickname: "",
    password: "",
    confirmPassword: "",
  };

  constructor(private router: Router) {}

  toggleMode(isLogin: boolean) {
    this.isLoginMode = isLogin;
    // Reset form data optionally, or keep it. Let's keep email.
    this.authData.confirmPassword = "";
    this.authData.nickname = "";
  }

  onSubmit() {
    console.log("Auth Form Submitted", this.authData);

    if (this.isLoginMode) {
      // Mock Login
      alert("Login Successful! Welcome back.");
    } else {
      // Mock Register
      if (this.authData.password !== this.authData.confirmPassword) {
        return;
      }
      alert(`Account created for ${this.authData.nickname}!`);
    }

    // Redirect to Shop
    this.router.navigate(["/shop"]);
  }
}
