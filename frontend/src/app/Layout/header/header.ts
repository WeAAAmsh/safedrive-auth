import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {

  links = [
    { id: 'section-home', label: 'Home' },
    { id: 'section-about', label: 'About' },
    { id: 'section-goal', label: 'Goal' },
    { id: 'section-ratings', label: 'Ratings' },
  ];

  active = signal('section-home');

  solid = signal(false);

  constructor() {

    document.addEventListener('scroll', () => this.onScroll(), true);
  }

  onScroll() {
    let current = this.links[0].id;
    for (const l of this.links) {
      const el = document.getElementById(l.id);

      if (el && el.getBoundingClientRect().top <= 150) current = l.id;
    }
    this.active.set(current);
    this.solid.set((document.body.scrollTop || document.documentElement.scrollTop) > 40);
  }
}
