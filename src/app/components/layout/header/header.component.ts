import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ProfileIconsComponent } from "../../ui/profile-icons/profile-icons.component";
import { DesktopNavComponent } from "../../ui/desktop-nav/desktop-nav.component";

@Component({
  selector: 'header-section',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    ProfileIconsComponent,
    DesktopNavComponent
],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  @Output() menuToggled = new EventEmitter<void>();

  onMenuClick() {
    this.menuToggled.emit();
  }
}