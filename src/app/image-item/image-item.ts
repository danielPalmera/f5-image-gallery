import { Component, input, output } from '@angular/core';
import { ImageInterfaceTs } from '../interfaces/image-interface.ts';

@Component({
  selector: 'app-image-item',
  templateUrl: './image-item.html',
  styleUrl: './image-item.css',
})
export class ImageItem {
  imagen = input.required<ImageInterfaceTs>();
  esPrimera = input(false);
  imagenBorrada = output<string>();

  borrarImagen(id: string) {
    this.imagenBorrada.emit(id);
  }

}
