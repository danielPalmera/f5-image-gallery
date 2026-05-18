import { Component } from '@angular/core';
import { ImageInterfaceTs } from '../interfaces/image-interface.ts';
import { ImageItem } from '../image-item/image-item';

@Component({
  selector: 'app-gallery',
  imports: [ImageItem],
  templateUrl: './gallery.html',
  styleUrl: './gallery.css',
})
export class Gallery {
  public listaImagenes: ImageInterfaceTs[] = [
    {
      id: '1',
      src: 'https://picsum.photos/id/1015/800/600',
      alt: 'Imagen 1',
    },
    {
      id: '2',
      src: 'https://picsum.photos/id/1016/800/600',
      alt: 'Imagen 2',
    },
    {
      id: '3',
      src: 'https://picsum.photos/id/1018/800/600',
      alt: 'Imagen 3',
    },
    {
      id: '4',
      src: 'https://picsum.photos/id/1020/800/600',
      alt: 'Imagen 4',
    },
    {
      id: '5',
      src: 'https://picsum.photos/id/1024/800/600',
      alt: 'Imagen 5',
    },
    {
      id: '6',
      src: 'https://picsum.photos/id/1025/800/600',
      alt: 'Imagen 6',
    },
    {
      id: '7',
      src: 'https://picsum.photos/id/1031/800/600',
      alt: 'Imagen 7',
    },
    {
      id: '8',
      src: 'https://picsum.photos/id/1033/800/600',
      alt: 'Imagen 8',
    },
    {
      id: '9',
      src: 'https://picsum.photos/id/1035/800/600',
      alt: 'Imagen 9',
    },
    {
      id: '10',
      src: 'https://picsum.photos/id/1037/800/600',
      alt: 'Imagen 10',
    },
    {
      id: '11',
      src: 'https://picsum.photos/id/1040/800/600',
      alt: 'Imagen 11',
    },
    {
      id: '12',
      src: 'https://picsum.photos/id/1041/800/600',
      alt: 'Imagen 12',
    },
    {
      id: '13',
      src: 'https://picsum.photos/id/1042/800/600',
      alt: 'Imagen 13',
    },
    {
      id: '14',
      src: 'https://picsum.photos/id/1043/800/600',
      alt: 'Imagen 14',
    },
    {
      id: '15',
      src: 'https://picsum.photos/id/1050/800/600',
      alt: 'Imagen 15',
    },
    {
      id: '16',
      src: 'https://picsum.photos/id/1051/800/600',
      alt: 'Imagen 16',
    },
    {
      id: '17',
      src: 'https://picsum.photos/id/1052/800/600',
      alt: 'Imagen 17',
    },
    {
      id: '18',
      src: 'https://picsum.photos/id/1053/800/600',
      alt: 'Imagen 18',
    },
    {
      id: '19',
      src: 'https://picsum.photos/id/1060/800/600',
      alt: 'Imagen 19',
    },
    {
      id: '20',
      src: 'https://picsum.photos/id/1069/800/600',
      alt: 'Imagen 20',
    },
  ];

  eliminarImagen(id: string): void {
    this.listaImagenes = this.listaImagenes.filter((imagen) => imagen.id !== id);
  }
}
