import { Component } from '@angular/core';
import { NavigationItemComponent } from "../navigation-item/navigation-item.component";

import {MatIconModule} from '@angular/material/icon';
import {MatMenuModule} from '@angular/material/menu';
import {MatButtonModule} from '@angular/material/button';

import { ScreenSizeService } from '../screen-size.service';

@Component({
    selector: 'app-navigation',
    standalone: true,
    imports: [NavigationItemComponent, MatButtonModule, MatMenuModule, MatIconModule],
    templateUrl: './navigation.component.html',
    styleUrl: './navigation.component.css'
})


export class NavigationComponent {
  buttons: NavItem[] = [
    {id: 1, name: "About me", route: ""}, 
    {id: 2, name: "Work Projects", route: ""},
    {id: 3, name: "Contact", route: ""}
  ];

  constructor(
    public screenSizeServer: ScreenSizeService)
  {
  }
}

export interface NavItem {
  id: number;
  name: string;
  route: string;
}