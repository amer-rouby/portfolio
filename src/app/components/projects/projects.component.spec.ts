import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProjectsComponent } from './projects.component';
import { Project } from '../../models/types';

describe('ProjectsComponent', () => {
  let component: ProjectsComponent;
  let fixture: ComponentFixture<ProjectsComponent>;

  const mockProjects: Project[] = [
    {
      type: 'Enterprise Platform',
      name: 'Smartpharma',
      summary: 'E-commerce platform with payment integration',
      impact: ['Payment gateway', 'Multi-version support'],
      stack: ['Angular', 'NgRx', 'REST API']
    }
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectsComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ProjectsComponent);
    component = fixture.componentInstance;
    component.projects = mockProjects;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have projects input', () => {
    expect(component.projects).toEqual(mockProjects);
  });
});