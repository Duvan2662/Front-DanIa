import { Component, Input } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import { ChatMessage } from '../../interfaces/message.interface';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-chat-message',
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './chat-message.html',
  styleUrl: './chat-message.css',
})
export class ChatMessageComponent {
  @Input({ required: true }) message!: ChatMessage;
}
