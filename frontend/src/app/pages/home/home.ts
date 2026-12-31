import { Component, inject } from "@angular/core";
import { RouterLink } from "@angular/router";
import { ThemeService } from "../../Core/services/theme.service";

@Component({
  selector: "app-home",
  standalone: true,
  imports: [RouterLink],
  templateUrl: "./home.html",
  styleUrl: "./home.css",
})
export class Home {
  readonly themeService = inject(ThemeService);
  readonly theme = this.themeService.theme;
}
