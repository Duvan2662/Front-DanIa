import { Component, Input } from '@angular/core';
import { LucideAngularModule } from "lucide-angular";
import { CardInterface } from '../../interfaces/card.interface';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card-area',
  imports: [LucideAngularModule,CommonModule],
  templateUrl: './card-area.html',
  styleUrl: './card-area.css',
})
export class CardArea {
  @Input() card!: CardInterface;
}
