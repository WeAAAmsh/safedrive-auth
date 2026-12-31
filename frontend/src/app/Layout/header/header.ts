import { Component, computed, inject } from "@angular/core";
import { RouterLink, RouterLinkActive } from "@angular/router";
import { AuthService } from "../../Core/services/auth.service";
import { ThemeService } from "../../Core/services/theme.service";
@Component({
  selector: "app-header",
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: "./header.html",
  styleUrl: "./header.css",
})
export class Header {
  readonly auth = inject(AuthService);
  readonly themeService = inject(ThemeService);
  readonly roleKey = computed(() => {
    const r = (this.auth.user()?.role ?? "").toLowerCase();
    if (r === "admin") return "admin";
    if (r === "safetymanager" || r === "manager") return "manager";
    if (r === "driver") return "driver";
    return "user";
  });

  readonly isStaff = computed(() => {
    const key = this.roleKey();
    return key === "admin" || key === "manager";
  });

  readonly isDriver = computed(() => this.roleKey() === "driver");

  readonly roleLabel = computed(() => {
    switch (this.roleKey()) {
      case "admin":
        return "Admin";
      case "manager":
        return "Safety Manager";
      case "driver":
        return "Driver";
      default:
        return "Member";
    }
  });

  logout(): void {
    this.auth.logout(true);
  }
}
