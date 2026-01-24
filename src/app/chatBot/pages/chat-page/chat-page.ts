import { Component } from '@angular/core';
import { Header } from "../../../shared/components/header/header";
import { MessagesArea } from "../../components/messages-area/messages-area";
import { ChatInput } from "../../components/chat-input/chat-input";
import { ChatService } from '../../services/chat.service';

@Component({
  selector: 'app-chat-page',
  imports: [Header, MessagesArea, ChatInput],
  templateUrl: './chat-page.html',
  styleUrl: './chat-page.css',
})
export class ChatPage {

  constructor(private chatService: ChatService) {}

  handleSend(event: { text: string; file?: File }): void {
    // Validar que haya texto o archivo
    if (event.text.trim() === '' && !event.file) {
      return;
    }

    // Enviar mensaje al servicio
    this.chatService.sendMessage(event.text, event.file);
  }
}



