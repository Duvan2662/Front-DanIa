import { Component, ElementRef, EventEmitter, Output, ViewChild } from '@angular/core';
import { LucideAngularModule } from "lucide-angular";
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-chat-input',
  imports: [CommonModule, LucideAngularModule, FormsModule],
  templateUrl: './chat-input.html',
  styleUrl: './chat-input.css',
})
export class ChatInput {
  @Output() sendMessage = new EventEmitter<{ text: string; file?: File }>();

  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  message = '';
  uploadedFile?: File;

  onSend() {
    if (!this.message.trim() && !this.uploadedFile) return;

    this.sendMessage.emit({
      text: this.message.trim(),
      file: this.uploadedFile,
    });

    this.message = '';
    this.uploadedFile = undefined;
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files?.length) {
      this.uploadedFile = input.files[0];
    }
  }

  removeFile() {
    this.uploadedFile = undefined;
    this.fileInput.nativeElement.value = '';
  }

  triggerFileInput() {
    this.fileInput.nativeElement.click();
  }

  onKeyPress(event: KeyboardEvent) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.onSend();
    }
  }
}
