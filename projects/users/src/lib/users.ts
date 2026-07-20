import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'lib-users',
  imports: [RouterOutlet],
  template: `<router-outlet />`,
})
export class Users {}
