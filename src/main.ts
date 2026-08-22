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
      value: '30%',
      title: 'Faster initial load time',
      description: 'Cut initial application load time through lazy loading, dynamic code splitting, and OnPush change detection on a production Angular platform.'
    },
    {
      value: '15+',
      title: 'Reusable UI components shipped',
      description: 'Built a component library with Angular Material and SCSS that cut new-feature development time across the engineering team.'
    },
    {
      value: '4+ Years',
      title: 'Angular-focused experience',
      description: 'Angular v16+, RxJS, NgRx, and standalone/signals-based architecture, working with international remote teams.'
    }
  ];

  projects: Project[] = [
    {
      name: 'Zaki Supermarket',
      type: 'Full-Stack Retail Management System + Mobile (in progress)',
      summary: 'A complete retail management system - Spring Boot API and Angular front end - covering POS, inventory, purchasing, and a 13-feature rule-based "Zaki AI" layer, with a companion mobile app in progress.',
      impact: [
        'Designed 13 zero-cost, rule-based "AI" features (stockout-risk prediction, reorder/pricing recommendations, anomaly detection, a data-grounded Q&A assistant) - no paid AI API, every answer traceable to real store data.',
        'Built offline-first POS (service worker + IndexedDB sync queue) and an Egyptian e-invoice (ETA) integration layer.',
        'Own the system end to end: PostgreSQL schema, Spring Security/JWT auth, an Angular 22 standalone/signals front end, and a mobile client underway.'
      ],
      stack: ['Angular', 'Spring Boot', 'PostgreSQL', 'JWT', 'RxJS']
    },
    {
      name: 'Smartpharma',
      type: 'Full-Stack Platform - Web + Mobile',
      summary: 'A multi-tenant pharmacy management platform: Spring Boot API, Angular web app, and an Ionic/Capacitor mobile app.',
      impact: [
        'Built dynamic payment gateway forms with custom Reactive Form validation, reducing checkout errors by 25%.',
        'Streamlined checkout data flow with RxJS for real-time inventory and payment state synchronization.',
        'Shipped a companion Ionic/Capacitor mobile app (barcode scanning, camera) alongside the web platform.'
      ],
      stack: ['Angular', 'Spring Boot', 'Ionic/Capacitor', 'RxJS']
    },
    {
      name: 'Sahm Food Smart POS',
      type: 'Full-Stack Restaurant POS (Hiring Challenge)',
      summary: 'An Arabic-first smart restaurant POS workspace built for a technical hiring challenge - live orders, AI recommendations, and offline recovery.',
      impact: [
        'Built a live orders workspace and kitchen-load monitor with simulated real-time status updates.',
        'Implemented offline support with optimistic action queuing, duplicate prevention, and reconnection recovery.',
        'Covered core flows with automated tests: search, order transitions, kitchen priority, and offline queue behavior.'
      ],
      stack: ['Angular', 'RxJS', 'RTL/i18n', 'Testing']
    },
    {
      name: 'Employees Management System',
      type: 'Full-Stack Internal Dashboard',
      summary: 'An enterprise administration dashboard - Spring Boot API and Angular front end - for tracking and managing corporate workforce metrics.',
      impact: [
        'Implemented client-side state management with NgRx Store, keeping state predictable across complex workflows.',
        'Designed interactive data grids with custom client-side validation rules to maintain data integrity.',
        'Built with Reactive Forms for complex administrative data entry.'
      ],
      stack: ['Angular', 'Spring Boot', 'NgRx', 'Reactive Forms']
    }
  ];

  skillGroups: SkillGroup[] = [
    {
      title: 'Angular',
      note: 'Building scalable Angular apps with predictable data flow and maintainable UI patterns.',
      skills: ['Angular v16+', 'Standalone Components', 'Signals', 'RxJS', 'NgRx', 'Lazy Loading']
    },
    {
      title: 'Languages & Styling',
      note: 'Core languages and styling tools used day to day.',
      skills: ['TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'SCSS']
    },
    {
      title: 'Frameworks & UI',
      note: 'UI frameworks and component libraries for production interfaces.',
      skills: ['Angular Material', 'React', 'Bootstrap', 'REST APIs']
    },
    {
      title: 'Tooling & Workflow',
      note: 'How the code actually gets built, reviewed, and shipped.',
      skills: ['Git', 'GitHub', 'Git Worktrees', 'Webpack', 'Agile/Scrum', 'VS Code']
    }
  ];
}

bootstrapApplication(App).catch((err) => console.error(err));