import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BreakpointObserver, Breakpoints, BreakpointState } from '@angular/cdk/layout';

import { HeaderComponent } from "./header/header.component";
import { ScreenSizeService } from './screen-size.service';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [RouterOutlet, HeaderComponent],
    templateUrl: './app.component.html',
    styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'Veronika Kotckovich';

  constructor(
    private breakpointObserver: BreakpointObserver, 
    private screenSizeServer: ScreenSizeService)
  {
  }

  ngOnInit() {
  
    this.breakpointObserver.observe([Breakpoints.XSmall, Breakpoints.Small])
      .subscribe((state: BreakpointState) => {
        if (state.matches) {
          if (state.breakpoints[Breakpoints.Small]) {
            this.screenSizeServer.isSmallScreen = true;
            this.screenSizeServer.isXSmallScreen = false;
          }
          if (state.breakpoints[Breakpoints.XSmall]) {
            this.screenSizeServer.isXSmallScreen = true;
          }
        }
        else
        {
          this.screenSizeServer.isSmallScreen = false;
          this.screenSizeServer.isXSmallScreen = false;
        }
    });
  }
}
