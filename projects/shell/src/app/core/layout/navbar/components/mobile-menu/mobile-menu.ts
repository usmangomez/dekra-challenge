import { Component, output } from '@angular/core';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-mobile-menu',
  imports: [MatIcon],
  templateUrl: './mobile-menu.html',
  styleUrl: './mobile-menu.scss',
})
export class MobileMenu {
  itemSelected = output<string>();
  menuClose = output<boolean>();

  protected handleMobileMenuClick() {
    this.menuClose.emit(false);
  }

  protected handleNavigationClick(users: string) {
    this.itemSelected.emit(users);
  }
}
