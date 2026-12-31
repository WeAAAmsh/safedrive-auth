import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../Core/services/auth.service';
import { ThemeService } from '../../Core/services/theme.service';

@Component({
  selector: 'app-my-home',
  imports: [RouterLink],
  templateUrl: './my-home.html',
  styleUrl: './my-home.css',
})
export class MyHome {
  readonly auth = inject(AuthService);
  readonly themeService = inject(ThemeService);
}
