import { Component } from '@angular/core';
import { Header } from "../../../shared/components/header/header";
import { MessagesArea } from "../../components/messages-area/messages-area";
import { ChatInput } from "../../components/chat-input/chat-input";

@Component({
  selector: 'app-chat-page',
  imports: [Header, MessagesArea, ChatInput],
  templateUrl: './chat-page.html',
  styleUrl: './chat-page.css',
})
export class ChatPage {
  handleSend(event: { text: string; file?: File }) {
    console.log('Mensaje enviado:', event);
    // Aquí luego conectamos al ChatService
  }


}
