import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Gallery } from "./gallery/gallery";

@Component({
  selector: 'app-root',
  imports: [Gallery, RouterOutlet],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('f5 image-gallery');
}
