import { Component } from '@angular/core';
import { SlideContainerComponent } from "../slide-container/slide-container.component";
import { ScreenSizeService } from '../services/screen-size.service';

@Component({
  selector: 'app-homepage',
  standalone: true,
  imports: [SlideContainerComponent],
  templateUrl: './homepage.component.html',
  styleUrl: './homepage.component.css',
})
export class HomepageComponent {
   constructor(
        public screenSizeServer: ScreenSizeService)
      {
      }
}
