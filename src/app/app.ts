/*
* File: app.ts
* Author: Kocsis Laura
* Copyright: 2026, Kocsis Laura
* Group: én
* Date: 2026-12-08
* Github: https://github.com/felhasznaloneved/
* Licenc: MIT
*/


import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLinkActive, RouterLink } from '@angular/router';

@Component({
  imports: [RouterOutlet, RouterLinkActive, RouterLink],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('zeneialbum');
}
