import { Component } from '@angular/core';
import { ProfileIconsComponent } from "../../ui/profile-icons/profile-icons.component";

@Component({
  selector: 'header-section',
  imports: [ProfileIconsComponent],
  standalone: true,
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {

}
