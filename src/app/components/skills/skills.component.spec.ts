import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SkillsComponent } from './skills.component';
import { SkillGroup } from '../../models/types';

describe('SkillsComponent', () => {
  let component: SkillsComponent;
  let fixture: ComponentFixture<SkillsComponent>;

  const mockSkillGroups: SkillGroup[] = [
    {
      title: 'Frontend',
      note: 'Core frontend technologies',
      skills: ['Angular', 'React', 'TypeScript']
    }
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SkillsComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(SkillsComponent);
    component = fixture.componentInstance;
    component.skillGroups = mockSkillGroups;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have skillGroups input', () => {
    expect(component.skillGroups).toEqual(mockSkillGroups);
  });
});