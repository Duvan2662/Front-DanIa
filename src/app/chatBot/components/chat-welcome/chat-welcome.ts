import { Component, Input } from '@angular/core';
import { LucideAngularModule } from "lucide-angular";
import { CardArea } from "../card-area/card-area";
import { CardInterface } from '../../interfaces/card.interface';

@Component({
  selector: 'app-chat-welcome',
  imports: [LucideAngularModule, CardArea],
  templateUrl: './chat-welcome.html',
  styleUrl: './chat-welcome.css',
})
export class ChatWelcome {
  @Input() cards: CardInterface[] = [];
}
