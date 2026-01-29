import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-slide-card',
  imports: [],
  standalone: true,
  templateUrl: './slide-card.component.html',
  styleUrl: './slide-card.component.css',
})
export class SlideCardComponent {
  @Input() text: string = "template"
}
