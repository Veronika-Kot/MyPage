import { Component, effect } from '@angular/core';
import { NavigationItemComponent } from "../navigation-item/navigation-item.component";

import {MatIconModule} from '@angular/material/icon';
import {MatMenuModule} from '@angular/material/menu';
import {MatButtonModule} from '@angular/material/button';

import { ScreenSizeService } from '../services/screen-size.service';
import { RouterModule } from '@angular/router';

@Component({
    selector: 'app-navigation',
    standalone: true,
    imports: [NavigationItemComponent, MatButtonModule, MatMenuModule, MatIconModule, RouterModule],
    templateUrl: './navigation.component.html',
    styleUrl: './navigation.component.css',
})


export class NavigationComponent {
  buttons: NavItem[] = [
    {id: 1, name: "About me", route: "/about"}, 
    {id: 2, name: "Work Projects", route: "/home"},
    {id: 3, name: "Contact", route: "/"}
  ];

  constructor(
    public screenSizeServer: ScreenSizeService)
  {

    effect(() => {
      console.log("Screen is small " + this.screenSizeServer.isSmallScreen())
      }
    )
  }
}

export interface NavItem {
  id: number;
  name: string;
  route: string;
}