import { Component, Input } from '@angular/core';
import { ScreenSizeService } from '../screen-size.service';

@Component({
    selector: 'app-navigation-item',
    standalone: true,
    imports: [],
    templateUrl: './navigation-item.component.html',
    styleUrl: './navigation-item.component.css'
})

export class NavigationItemComponent {
  @Input() id: number;
  @Input() name: string;
  @Input() route: string;

  constructor(
      public screenSizeServer: ScreenSizeService)
    {
    }
}
