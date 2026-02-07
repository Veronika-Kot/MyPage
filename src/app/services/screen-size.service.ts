import { computed, inject, Injectable } from '@angular/core';
import { BreakpointObserver, BreakpointState } from '@angular/cdk/layout';
import { toSignal } from '@angular/core/rxjs-interop';

@Injectable({
  providedIn: 'root',
})

export class ScreenSizeService {
    breakpointObserver = inject(BreakpointObserver)

    private readonly xSmall = "(max-width: 600px)"
    private readonly small = "(min-width: 601px) and (max-width: 900px)"
    private readonly medium = "(min-width: 901px) and (max-width: 1050px)"
    private readonly large = "(min-width: 1051px)"
    
    screenWidth = toSignal(this.breakpointObserver.observe([this.xSmall, this.small, this.medium, this.large]),
      { initialValue: { matches: false, breakpoints: {} } as BreakpointState });
    

    isXSmallScreen = computed(() => this.screenWidth().breakpoints[this.xSmall]);
    isSmallScreen = computed(() => this.screenWidth().breakpoints[this.small]);
    isMediumScreen = computed(() => this.screenWidth().breakpoints[this.medium]);
    isLargeScreen = computed(() => this.screenWidth().breakpoints[this.large]);

    isXSmallScreenOrSmallScreen = computed(() => this.isXSmallScreen() || this.isSmallScreen());

    getClass(): string
    {
      if (this.isXSmallScreen())
      {
        return 'xSmall'
      }
      if (this.isSmallScreen())
      {
        return 'small'
      }
      if (this.isMediumScreen())
      {
        return 'medium'
      }
      if (this.isLargeScreen())
      {
        return 'large'
      }
      return ''
    }
}
