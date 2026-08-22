import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  @Input() isDarkMode = true;
  @Output() toggle = new EventEmitter<void>();
  brandText = String.fromCharCode(60) + 'AE/' + String.fromCharCode(62);
}
