import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TrackingIndicator } from './tracking-indicator';

describe('TrackingIndicator', () => {
  let component: TrackingIndicator;
  let fixture: ComponentFixture<TrackingIndicator>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrackingIndicator],
    }).compileComponents();

    fixture = TestBed.createComponent(TrackingIndicator);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
