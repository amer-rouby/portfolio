import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NavbarComponent } from './navbar.component';

describe('NavbarComponent', () => {
  let component: NavbarComponent;
  let fixture: ComponentFixture<NavbarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavbarComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(NavbarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have default isDarkMode as true', () => {
    expect(component.isDarkMode).toBe(true);
  });

  it('should have brand text', () => {
    expect(component.brandText).toBe('</AE/>');
  });

  it('should emit toggle event when button is clicked', () => {
    spyOn(component.toggle, 'emit');
    const button = fixture.nativeElement.querySelector('.theme-toggle');
    button.click();
    expect(component.toggle.emit).toHaveBeenCalled();
  });
});