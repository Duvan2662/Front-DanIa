import { Component, ElementRef, EventEmitter, inject, Output, ViewChild } from '@angular/core';
import { LucideAngularModule } from "lucide-angular";
import { FormsModule } from '@angular/forms';
import { AsyncPipe, CommonModule } from '@angular/common';
import { ChatService } from '../../services/chat.service';

@Component({
  selector: 'app-chat-input',
  imports: [CommonModule, AsyncPipe, LucideAngularModule, FormsModule],
  templateUrl: './chat-input.html',
  styleUrl: './chat-input.css',
})
export class ChatInput {
  @Output() sendMessage = new EventEmitter<{ text: string; file?: File }>();

  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  private chatService = inject(ChatService);
  public isTyping$ = this.chatService.isTyping$;
  message = '';
  uploadedFile?: File;

  // Tipos de archivo válidos (igual que en React)
  private readonly VALID_FILE_TYPES = [
    'application/pdf',
    'text/plain',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ];

  onSend() {
    if (!this.message.trim() && !this.uploadedFile) return;

    this.sendMessage.emit({
      text: this.message.trim(),
      file: this.uploadedFile,
    });

    this.message = '';
    this.uploadedFile = undefined;
    if (this.fileInput?.nativeElement) {
      this.fileInput.nativeElement.value = '';
    }
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (file) {
      // Validar tipo de archivo (como en React)
      if (this.VALID_FILE_TYPES.includes(file.type)) {
        this.uploadedFile = file;
      } else {
        alert('Por favor, sube un archivo en formato PDF, TXT o DOC');
        // Limpiar el input si el archivo no es válido
        input.value = '';
      }
    }
  }

  removeFile(): void {
    this.uploadedFile = undefined;
    if (this.fileInput?.nativeElement) {
      this.fileInput.nativeElement.value = '';
    }
  }

  triggerFileInput(): void {
    this.fileInput?.nativeElement.click();
  }

  onKeyPress(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.onSend();
    }
  }
}
