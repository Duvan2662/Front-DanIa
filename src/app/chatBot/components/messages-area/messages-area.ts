import { Component } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import { CardArea } from "../card-area/card-area";
import { CardInterface } from '../../interfaces/card.interface';

@Component({
  selector: 'app-messages-area',
  imports: [LucideAngularModule, CardArea],
  templateUrl: './messages-area.html',
  styleUrl: './messages-area.css',
})
export class MessagesArea {
  public cards: CardInterface[] = [
    {
      iconName: 'file-text',
      iconColor: 'text-indigo-600',
      bgColor: 'bg-indigo-100',
      title: 'Sube tus documentos',
      description: 'Carga PDFs, TXT o DOC con tus requerimientos',
    },
    {
      iconName: 'bot',
      iconColor: 'text-purple-600',
      bgColor: 'bg-purple-100',
      title: 'Análisis inteligente',
      description: 'DanIA analiza y extrae los requerimientos clave',
    },
    {
      iconName: 'file-text',
      iconColor: 'text-green-600',
      bgColor: 'bg-green-100',
      title: 'Casos de prueba listos',
      description: 'Recibe casos de prueba detallados y accionables',
    },
  ];


}
