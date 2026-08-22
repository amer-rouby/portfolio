import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MetricsComponent } from './metrics.component';
import { Achievement } from '../../models/types';

describe('MetricsComponent', () => {
  let component: MetricsComponent;
  let fixture: ComponentFixture<MetricsComponent>;

  const mockAchievements: Achievement[] = [
    {
      value: '35%',
      title: 'UI Delivery',
      description: 'Improved delivery speed'
    },
    {
      value: '10+',
      title: 'Projects',
      description: 'Enterprise applications'
    }
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MetricsComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(MetricsComponent);
    component = fixture.componentInstance;
    component.achievements = mockAchievements;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have achievements input', () => {
    expect(component.achievements).toEqual(mockAchievements);
  });
});