import { Component } from '@angular/core';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  selector: 'profile-icons',
  standalone: true,
  imports: [MatTooltipModule],
  templateUrl: './profile-icons.component.html',
  styleUrl: './profile-icons.component.scss',
})

export class ProfileIconsComponent {
  socialLinks = [
    { label: 'LinkedIn', icon: 'linkedin.svg', url: 'https://linkedin.com/in/ehsan-abdi' },
    { label: 'GitHub', icon: 'github.svg', url: 'https://github.com/ehsan-abdi' },
    { label: 'Google Scholar', icon: 'google-scholar.svg', url: 'https://scholar.google.com/citations?user=-41jHDEAAAAJ&hl=en' },
    { label: 'Research Gate', icon: 'research-gate.svg', url: 'https://www.researchgate.net/profile/Ehsan-Abdi-2' },
    { label: 'ORCiD', icon: 'orcid.svg', url: 'https://orcid.org/0000-0002-6118-9308' },
    { label: 'Email', icon: 'email.svg', url: 'mailto:hi@ehsanabdi.com' },
    { label: 'IEEE', icon: 'ieee.svg', url: 'https://ieeexplore.ieee.org/author/37314066900', isIeee: true },
  ];
}