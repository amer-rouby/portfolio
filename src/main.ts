import { bootstrapApplication } from '@angular/platform-browser';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { NavbarComponent } from './app/components/navbar/navbar.component';
import { HeroComponent } from './app/components/hero/hero.component';
import { StackStripComponent } from './app/components/stack-strip/stack-strip.component';
import { MetricsComponent } from './app/components/metrics/metrics.component';
import { AboutComponent } from './app/components/about/about.component';
import { ProjectsComponent } from './app/components/projects/projects.component';
import { SkillsComponent } from './app/components/skills/skills.component';
import { ExperienceComponent } from './app/components/experience/experience.component';
import { ContactComponent } from './app/components/contact/contact.component';
import { Achievement, Project, SkillGroup } from './app/models/types';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    NavbarComponent,
    HeroComponent,
    StackStripComponent,
    MetricsComponent,
    AboutComponent,
    ProjectsComponent,
    SkillsComponent,
    ExperienceComponent,
    ContactComponent
  ],
  template: `
    <main class="site" [class.dark-mode]="isDarkMode">
      <div class="background-scene" aria-hidden="true">
        <span *ngFor="let particle of particles" [style.--x]="particle.x" [style.--y]="particle.y" [style.--d]="particle.delay"></span>
      </div>

      <div class="page-shell">
        <app-navbar [isDarkMode]="isDarkMode" (toggle)="toggleTheme()"></app-navbar>
        <app-hero></app-hero>
        <app-stack-strip></app-stack-strip>
        <app-metrics [achievements]="achievements"></app-metrics>
        <app-about></app-about>
        <app-projects [projects]="projects"></app-projects>
        <app-skills [skillGroups]="skillGroups"></app-skills>
        <app-experience></app-experience>
        <app-contact></app-contact>
      </div>
    </main>
  `
})
export class App {
  isDarkMode = true;

  particles = [
    { x: '8%', y: '18%', delay: '0s' },
    { x: '22%', y: '72%', delay: '1.8s' },
    { x: '37%', y: '24%', delay: '0.9s' },
    { x: '53%', y: '78%', delay: '2.7s' },
    { x: '68%', y: '16%', delay: '1.2s' },
    { x: '82%', y: '64%', delay: '3.1s' },
    { x: '94%', y: '30%', delay: '2.2s' }
  ];

  toggleTheme(): void {
    this.isDarkMode = !this.isDarkMode;
  }

  achievements: Achievement[] = [
    {
      value: '35%',
      title: 'Faster UI delivery',
      description: 'Accelerated cross-team product delivery by leading a centralized reusable component library based on design system principles.'
    },
    {
      value: 'Angular v16+',
      title: 'Deep frontend architecture',
      description: 'Advanced Angular work across RxJS streams, NgRx Store, signal state management, custom directives, lazy loading, and modular code organization.'
    },
    {
      value: 'Enterprise',
      title: 'Production-grade delivery',
      description: 'Experience with secure REST integrations, performance optimization, Web Vitals, CI/CD automation, testing, and accessibility standards.'
    }
  ];

  projects: Project[] = [
    {
      name: 'Smartpharma',
      type: 'Enterprise E-Commerce Platform',
      summary: 'A scalable commerce experience with secure checkout flows and multi-provider payment integration.',
      impact: [
        'Engineered credit card payment gateway workflows with guarded transaction states.',
        'Improved multi-version maintenance through advanced Git worktree development flows.',
        'Designed checkout data handling patterns for reliable API-driven commerce journeys.'
      ],
      stack: ['Angular', 'TypeScript', 'REST APIs', 'Payments', 'Worktrees']
    },
    {
      name: 'Employees Management System',
      type: 'Internal Enterprise Dashboard',
      summary: 'A secure, data-heavy admin platform for operational teams and analytical workflows.',
      impact: [
        'Built advanced Reactive Forms for complex administrative data entry.',
        'Reduced unnecessary layout re-renders with deterministic state boundaries.',
        'Delivered clean analytical views for repeated enterprise use.'
      ],
      stack: ['Angular', 'Reactive Forms', 'State Management', 'Dashboards', 'Security']
    }
  ];

  skillGroups: SkillGroup[] = [
    {
      title: 'Angular Architecture',
      note: 'Building scalable Angular apps with predictable data flow, strong module boundaries, and maintainable UI patterns.',
      skills: ['Standalone APIs', 'RxJS Streams', 'NgRx Store', 'Signals', 'Custom Directives', 'Lazy Loading']
    },
    {
      title: 'Enterprise Frontend',
      note: 'Structuring products for multiple teams, shared UI foundations, and long-lived business applications.',
      skills: ['Micro-Frontends', 'Module Federation', 'Nx', 'Design Systems', 'SSR/SSG', 'Clean Architecture']
    },
    {
      title: 'Quality & Delivery',
      note: 'Keeping releases reliable through testing, automation, performance budgets, and measurable browser quality.',
      skills: ['Web Vitals', 'Cypress', 'Playwright', 'Jest', 'GitHub Actions', 'Docker']
    },
    {
      title: 'UI Engineering',
      note: 'Crafting accessible interfaces with semantic HTML, polished CSS, and responsive layouts that hold up in production.',
      skills: ['WCAG 2.1 AA', 'ARIA', 'SASS', 'CSS Grid', 'Material Design', 'Animations']
    }
  ];
}

bootstrapApplication(App).catch((err) => console.error(err));