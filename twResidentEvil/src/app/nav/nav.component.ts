import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterModule],
  selector: 'app-nav',
  styles: ``,
  templateUrl: './nav.component.html',
})
export class NavComponent {
  readonly active = 'text-red-500 font-semibold';
}
