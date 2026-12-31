import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-not-found',
  styleUrls: ['./not-found.css', '../../../../public/NotFound/css/style.css'],
  templateUrl: './not-found.html',
})
export class NotFound {}
