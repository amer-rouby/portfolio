import { Component, Input, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.css']
})
export class HeroComponent {
  phrases = [
    'scalable Angular applications',
    'reusable component libraries',
    'reactive state management',
    'high-performance dashboards'
  ];
  typedText = '';
  currentPhraseIndex = 0;
  currentCharIndex = 0;
  isDeleting = false;
  private typingSpeed = 100;
  private deletingSpeed = 50;
  private pauseDuration = 2000;
  private typingInterval: any;

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.type();
  }

  ngOnDestroy() {
    this.clearTimers();
  }

  private clearTimers() {
    if (this.typingInterval) {
      clearTimeout(this.typingInterval);
      this.typingInterval = null;
    }
  }

  private scheduleNext() {
    this.clearTimers();
    const currentPhrase = this.phrases[this.currentPhraseIndex];
    
    let delay = this.typingSpeed;
    
    // Check if we just finished typing
    if (!this.isDeleting && this.currentCharIndex === currentPhrase.length) {
      // Pause before deleting
      delay = this.pauseDuration;
      this.typingInterval = setTimeout(() => {
        this.isDeleting = true;
        this.type();
        this.cdr.detectChanges();
      }, delay);
      return;
    }
    
    // Check if we just finished deleting
    if (this.isDeleting && this.currentCharIndex === 0) {
      // Move to next phrase
      this.isDeleting = false;
      this.currentPhraseIndex = (this.currentPhraseIndex + 1) % this.phrases.length;
    }
    
    // Schedule next character
    delay = this.isDeleting ? this.deletingSpeed : this.typingSpeed;
    this.typingInterval = setTimeout(() => {
      this.type();
      this.cdr.detectChanges();
    }, delay);
  }

  type() {
    const currentPhrase = this.phrases[this.currentPhraseIndex];

    if (this.isDeleting) {
      this.currentCharIndex--;
      this.typedText = currentPhrase.substring(0, this.currentCharIndex);
    } else {
      this.currentCharIndex++;
      this.typedText = currentPhrase.substring(0, this.currentCharIndex);
    }

    this.scheduleNext();
  }
}
