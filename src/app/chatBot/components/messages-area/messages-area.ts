import { Component, ElementRef, inject, ViewChild } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import { CardInterface } from '../../interfaces/card.interface';
import { ChatMessageComponent } from '../chat-message/chat-message';
import { ChatWelcome } from "../chat-welcome/chat-welcome";
import { TypingIndicator } from "../typing-indicator/typing-indicator";
import { AsyncPipe } from '@angular/common';
import { Subscription } from 'rxjs';
import { ChatService } from '../../services/chat.service';

@Component({
  selector: 'app-messages-area',
  imports: [AsyncPipe, LucideAngularModule, ChatMessageComponent, ChatWelcome, TypingIndicator],
  templateUrl: './messages-area.html',
  styleUrl: './messages-area.css',
})
export class MessagesArea {
  @ViewChild('messagesEnd') private messagesEnd!: ElementRef<HTMLDivElement>;


  private chatService = inject(ChatService);

  // Observables del servicio
  public messages$ = this.chatService.messages$;
  public isTyping$ = this.chatService.isTyping$;
  public showWelcome$ = this.chatService.showWelcome$;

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

  private subscriptions = new Subscription();

  constructor() {
    // Suscribirse a cambios en mensajes para hacer scroll
    this.subscriptions.add(
      this.chatService.messages$.subscribe(() => {
        this.scrollToBottom();
      })
    );

    // Suscribirse a cambios en isTyping para hacer scroll
    this.subscriptions.add(
      this.chatService.isTyping$.subscribe(() => {
        this.scrollToBottom();
      })
    );
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }

  private scrollToBottom(): void {
    setTimeout(() => {
      this.messagesEnd?.nativeElement.scrollIntoView({
        behavior: 'smooth',
        block: 'end'
      });
    }, 100);
  }



}
