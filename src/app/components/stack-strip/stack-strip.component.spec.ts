import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StackStripComponent } from './stack-strip.component';

describe('StackStripComponent', () => {
  let component: StackStripComponent;
  let fixture: ComponentFixture<StackStripComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StackStripComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(StackStripComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});