import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BlogCommentCard } from './blog-comment-card';

describe('BlogCommentCard', () => {
  let component: BlogCommentCard;
  let fixture: ComponentFixture<BlogCommentCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BlogCommentCard],
    }).compileComponents();

    fixture = TestBed.createComponent(BlogCommentCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
