import { Component, inject, OnInit, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatRippleModule } from '@angular/material/core';
import { GalleryDialogComponent } from 'src/app/components/ui/gallery-dialog/gallery-dialog.component';
import { GalleryItem } from './models/gallery-item.interface';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [MatDialogModule, MatRippleModule],
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.scss']
})

export class GalleryComponent implements OnInit {
  private http = inject(HttpClient);
  private dialog = inject(MatDialog);
  
  photos = signal<any[]>([]);

  ngOnInit() {
    this.http.get<any[]>('assets/data/gallery.json').subscribe(res => this.photos.set(res));
  }

  openPhoto(photo: GalleryItem) {
    this.dialog.open<GalleryDialogComponent, GalleryItem>(GalleryDialogComponent, {
      data: photo,
      maxWidth: '95vw',
      maxHeight: '95vh',
      panelClass: 'custom-dialog-container' // Optional: for custom styling
    });
  }
}