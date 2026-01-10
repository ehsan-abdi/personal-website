import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { GalleryItem } from 'src/app/features/gallery/models/gallery-item.interface';

@Component({
  standalone: true,
  imports: [MatDialogModule],
  templateUrl: './gallery-dialog.component.html',
  styleUrl: './gallery-dialog.component.scss'
})

export class GalleryDialogComponent {
  readonly data = inject<GalleryItem>(MAT_DIALOG_DATA);
  readonly dialogRef = inject(MatDialogRef);
}