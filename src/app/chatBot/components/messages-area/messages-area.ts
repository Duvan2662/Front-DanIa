import { Component, ElementRef, ViewChild } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import { CardArea } from "../card-area/card-area";
import { CardInterface } from '../../interfaces/card.interface';
import { ChatMessage } from '../../interfaces/message.interface';
import { ChatMessageComponent } from '../chat-message/chat-message';
import { ChatWelcome } from "../chat-welcome/chat-welcome";
import { TypingIndicator } from "../typing-indicator/typing-indicator";

@Component({
  selector: 'app-messages-area',
  imports: [LucideAngularModule, ChatMessageComponent, ChatWelcome, TypingIndicator],
  templateUrl: './messages-area.html',
  styleUrl: './messages-area.css',
})
export class MessagesArea {
  @ViewChild('messagesEnd') private messagesEnd!: ElementRef<HTMLDivElement>;
  public messages = [];
  public isTyping = false;
  public showWelcome = true;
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

  private shouldScroll = false;

  ngAfterViewChecked(): void {
    if (this.shouldScroll) {
      this.scrollToBottom();
      this.shouldScroll = false;
    }
  }
  private scrollToBottom() {
    this.messagesEnd?.nativeElement.scrollIntoView({
      behavior: 'smooth',
      block: 'end'
    });
  }

  triggerScroll() {
    this.shouldScroll = true;
  }



}
