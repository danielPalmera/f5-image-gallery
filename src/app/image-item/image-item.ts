import { Component, input } from '@angular/core';
import { ImageInterfaceTs } from '../interfaces/image-interface.ts';

@Component({
  selector: 'app-image-item',
  imports: [],
  templateUrl: './image-item.html',
  styleUrl: './image-item.css',
})
export class ImageItem {
  imagen = input.required<ImageInterfaceTs>();
  esPrimera = input(false);
}
