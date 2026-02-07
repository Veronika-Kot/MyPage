import { Component, Input } from '@angular/core';
import { ScreenSizeService } from '../services/screen-size.service';

@Component({
  selector: 'app-slide-card',
  imports: [],
  standalone: true,
  templateUrl: './slide-card.component.html',
  styleUrl: './slide-card.component.css',
})
export class SlideCardComponent {
  @Input() text: string = "template"

  constructor(
    public screenSizeServer: ScreenSizeService)
  {
  }
}
