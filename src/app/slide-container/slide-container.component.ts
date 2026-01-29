import { Component } from '@angular/core';
import { SlideCardComponent } from "../slide-card/slide-card.component";
import {MatIconModule} from '@angular/material/icon';


@Component({
  selector: 'app-slide-container',
  standalone: true,
  imports: [SlideCardComponent, MatIconModule],
  templateUrl: './slide-container.component.html',
  styleUrl: './slide-container.component.css',
})
export class SlideContainerComponent {
  data = [{id: 1, active: true,  content: '7 years of IT experience, including 5 years as a Software Developer and 2.5 years as an Automation Engineer.'},
          {id: 2, active: false, content: '7 years of IT experience, including 5 years as a Software Developer and 2.5 years as an Automation Engineer.'}
          ]
}
