import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatChipsModule } from '@angular/material/chips';

interface EducationEntry {
  period: string;
  university: string;
  degree: string;
  logo: string;
  details?: string;
  modules?: string[];
  thesisTitle?: string;
  downloadUrl?: string;
  grade?: string;
  awards?: string[];
}

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [
    MatCardModule, 
    MatButtonModule, 
    MatIconModule, 
    MatDividerModule, 
    MatChipsModule
  ],
  templateUrl: './education.component.html',
  styleUrls: ['./education.component.scss']
})
export class EducationComponent {
  educationHistory: EducationEntry[] = [
    {
      period: 'Sep 2025 - Jun 2026',
      university: 'University of Cambridge',
      degree: 'Data Science with Machine Learning & AI Career Accelerator',
      logo: 'assets/logos/cambridge-university.svg',
      modules: [
        'Statistics and Unsupervised Learning',
        'Supervised Learning for Business Solutions',
        'Advanced Data Science Methods',
        'AI Strategy & Emerging Technologies',
        'Live Business Project'
      ]
    },
    {
      period: 'Sep 2019 – Apr 2021',
      university: 'University of Southampton',
      degree: 'MSc in Digital Business',
      logo: 'assets/logos/southampton-university.svg',
      grade: 'High Distinction',
      modules: [
        'Digital Marketing', 
        'Digital Entrepreneurship', 
        'Science of Social Media', 
        'Consultancy Skills',
        'Web Applications', 
        'Research Methods'
      ]
    },    
    {
      period: 'Jan 2004 – Mar 2007',
      university: 'University of Cambridge',
      degree: 'PhD in Electrical Engineering',
      logo: 'assets/logos/cambridge-university.svg',
      thesisTitle: 'Modelling and instrumentation of Brushless Doubly-Fed Machines',
      downloadUrl: 'assets/docs/theses/ehsan-abdi-phd-thesis.pdf',
      awards: [
        'Innovation in Engineering Award (Runner up) | IET',
        'PhD Scholarship | Churchill College & Cambridge Overseas Trust',
      ]
    },
    {
      period: 'Jan 2003 – Dec 2003',
      university: 'University of Cambridge',
      degree: 'MPhil in Electrical Engineering',
      logo: 'assets/logos/cambridge-university.svg',
      thesisTitle: 'Real-time rotor bar current measurements using Bluetooth technology',
      downloadUrl: 'assets/docs/theses/ehsan-abdi-mphil-thesis.pdf',
      awards: [
        'The Scientific Instrument Makers’ Postgraduate Award',
        'MPhil Scholarship | Cambridge University Engineering Department',
      ]
    },
    {
      period: 'Sep 1998 – Aug 2002',
      university: 'Sharif University of Technology',
      degree: 'BSc in Electrical and Electronic Engineering',
      logo: 'assets/logos/sharif-university.svg',
      grade: 'High Distinction',
    }
  ];
}