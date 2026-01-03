import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NAV_ITEMS } from 'src/app/core/configs/nav-items.config';

@Component({
  selector: 'desktop-nav',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './desktop-nav.component.html',
  styleUrl: './desktop-nav.component.scss',
})
export class DesktopNavComponent {

  readonly navItems = NAV_ITEMS;
}
