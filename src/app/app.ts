import { ChangeDetectionStrategy, Component } from '@angular/core';
import { LayoutComponent } from './shared/layout/layout';

@Component({
  selector: 'app-root',
  imports: [LayoutComponent],
  template: `<app-layout />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {}
