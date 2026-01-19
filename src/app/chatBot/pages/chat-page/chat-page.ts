import { Component } from '@angular/core';
import { Header } from "../../../shared/components/header/header";
import { MessagesArea } from "../../components/messages-area/messages-area";

@Component({
  selector: 'app-chat-page',
  imports: [Header, MessagesArea],
  templateUrl: './chat-page.html',
  styleUrl: './chat-page.css',
})
export class ChatPage {
  

}
