import { Component, input } from '@angular/core';
import { ImageInterfaceTs } from '../interfaces/image-interface.ts';

@Component({
  selector: 'app-image-item',
  templateUrl: './image-item.html',
  styleUrl: './image-item.css',
})
export class ImageItem {
  imagen = input.required<ImageInterfaceTs>();
  esPrimera = input(false);

  borrarImagen() {
    console.log('Imagen borrada:', this.imagen);
    // Aquí puedes agregar la lógica para eliminar la imagen
  }

}
