import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ExclusiveDealSection } from './exclusive-deal-section';

describe('ExclusiveDealSection', () => {
  let component: ExclusiveDealSection;
  let fixture: ComponentFixture<ExclusiveDealSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExclusiveDealSection],
    }).compileComponents();

    fixture = TestBed.createComponent(ExclusiveDealSection);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
