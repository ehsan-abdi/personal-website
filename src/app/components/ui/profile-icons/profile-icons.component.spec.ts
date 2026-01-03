import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProfileIconsComponent } from './profile-icons.component';

describe('ProfileIconsComponent', () => {
  let component: ProfileIconsComponent;
  let fixture: ComponentFixture<ProfileIconsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfileIconsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProfileIconsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
