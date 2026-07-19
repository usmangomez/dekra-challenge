import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from '../navbar/navbar';

@Component({
  selector: 'app-main',
  imports: [RouterOutlet, Navbar],
  templateUrl: './main.html',
  styleUrl: './main.scss',
})
export class Main {}
