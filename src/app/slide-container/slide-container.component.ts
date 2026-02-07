import { Component } from '@angular/core';
import { SlideCardComponent } from "../slide-card/slide-card.component";
import { MatIconModule } from '@angular/material/icon';
import { ScreenSizeService } from '../services/screen-size.service';


@Component({
  selector: 'app-slide-container',
  standalone: true,
  imports: [SlideCardComponent, MatIconModule],
  templateUrl: './slide-container.component.html',
  styleUrl: './slide-container.component.css',
})
export class SlideContainerComponent {
  constructor(
      public screenSizeServer: ScreenSizeService)
    {
    }

  currentIndex: number = 0;
  data = [{id: 1, active: true,  content: '7 years of IT experience, including 5 years as a Software Developer and 2.5 years as an Automation Engineer.'},
          {id: 2, active: false, content: '7 years of IT experience, including 5 years as a Software Developer and 2.5 years as an Automation Engineer.'}
  ]

  next()
  {
    if (this.currentIndex < this.data.length - 1)
    {
      this.currentIndex++;
      this.data.forEach(d => d.active = false);
      this.data[this.currentIndex].active = true;
    }
  }

  prev()
  { 
    if (this.currentIndex > 0)
    {
      this.currentIndex--;
      this.data.forEach(d => d.active = false);
      this.data[this.currentIndex].active = true;
    }
  }

  goTo(id: number)
  {
    this.currentIndex = id-1;
    this.data.forEach(d => d.active = false);
    this.data[this.currentIndex].active = true;
  }
}