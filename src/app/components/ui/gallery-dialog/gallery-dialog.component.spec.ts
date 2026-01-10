import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GalleryDialogComponent } from './gallery-dialog.component';

describe('GalleryDialogComponent', () => {
  let component: GalleryDialogComponent;
  let fixture: ComponentFixture<GalleryDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GalleryDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GalleryDialogComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
