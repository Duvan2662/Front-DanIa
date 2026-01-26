import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { BehaviorSubject, Observable, catchError, throwError } from 'rxjs';
import { ChatMessage } from '../interfaces/message.interface';
import { API_CONFIG } from '../../config/api.config';

// Interfaces para las respuestas del backend (deben coincidir con el backend)
interface TestCaseResponseDto {
  success: boolean;
  testCases: string;
  metadata: {
    sourceType: 'file' | 'text';
    fileName?: string;
    processedChunks: number;
    modelUsed: string;
    tokensUsed?: {
      prompt: number;
      completion: number;
      total: number;
    };
  };
  error?: string;
}

interface GenerateTestCasesDto {
  textContent?: string;
  promptTemplate?: string;
  temperature?: number;
  maxTokens?: number;
}

@Injectable({
  providedIn: 'root',
})
export class ChatService {
  private messagesSubject = new BehaviorSubject<ChatMessage[]>([]);
  public messages$: Observable<ChatMessage[]> = this.messagesSubject.asObservable();

  private isTypingSubject = new BehaviorSubject<boolean>(false);
  public isTyping$: Observable<boolean> = this.isTypingSubject.asObservable();

  private showWelcomeSubject = new BehaviorSubject<boolean>(true);
  public showWelcome$: Observable<boolean> = this.showWelcomeSubject.asObservable();

  private readonly apiUrl = API_CONFIG.baseUrl;

  constructor(private http: HttpClient) {
    // Verificar conexión con el backend al iniciar
    this.checkBackendHealth();
  }

  /**
   * Verifica que el backend esté funcionando
   */
  private checkBackendHealth(): void {
    this.http.get(`${this.apiUrl}${API_CONFIG.endpoints.health}`)
      .pipe(
        catchError((error) => {
          console.error('Backend no disponible:', error);
          return throwError(() => error);
        })
      )
      .subscribe({
        next: (response) => console.log('Backend conectado:', response),
        error: (error) => console.warn('No se pudo conectar al backend. Verifica que esté corriendo en http://localhost:3000')
      });
  }

  /**
   * Envía un mensaje del usuario y obtiene respuesta del backend
   */
  sendMessage(text: string, file?: File): void {
    // Ocultar bienvenida al primer mensaje
    if (this.showWelcomeSubject.value) {
      this.showWelcomeSubject.next(false);
    }

    // Agregar mensaje del usuario
    const userMessage: ChatMessage = {
      type: 'user',
      content: text,
      file: file,
      timestamp: new Date()
    };

    const currentMessages = this.messagesSubject.value;
    this.messagesSubject.next([...currentMessages, userMessage]);

    // Llamar al backend según si hay archivo o no
    if (file) {
      this.generateFromFile(text, file);
    } else {
      this.generateFromText(text);
    }
  }

  /**
   * Genera casos de prueba desde texto usando el backend
   */
  private generateFromText(text: string): void {
    this.isTypingSubject.next(true);

    const dto: GenerateTestCasesDto = {
      textContent: text,
      // Valores opcionales - ajusta según tus necesidades
      // temperature: 0.7,
      // maxTokens: 2000,
      // promptTemplate: 'custom-template'
    };

    console.log('Enviando al backend:', dto); // Para debug

    this.http.post<TestCaseResponseDto>(
      `${this.apiUrl}${API_CONFIG.endpoints.generateText}`,
      dto
    ).pipe(
      catchError(this.handleError.bind(this))
    ).subscribe({
      next: (response) => this.handleBackendResponse(response),
      error: (error) => {
        console.error('Error completo:', error);
        console.error('Detalles del error:', error.error);
        this.handleBackendError(error);
      }
    });
  }

  /**
   * Genera casos de prueba desde archivo usando el backend
   */
  private generateFromFile(text: string, file: File): void {
    this.isTypingSubject.next(true);

    const formData = new FormData();
    formData.append('file', file);

    // Agregar campos opcionales del DTO si hay texto adicional
    if (text && text.trim()) {
      formData.append('textContent', text);
    }

    // Puedes agregar más parámetros si lo necesitas:
    // formData.append('temperature', '0.7');
    // formData.append('maxTokens', '2000');

    this.http.post<TestCaseResponseDto>(
      `${this.apiUrl}${API_CONFIG.endpoints.generateFile}`,
      formData
    ).pipe(
      catchError(this.handleError.bind(this))
    ).subscribe({
      next: (response) => this.handleBackendResponse(response),
      error: (error) => this.handleBackendError(error)
    });
  }

  /**
   * Maneja la respuesta exitosa del backend
   */
  private handleBackendResponse(response: TestCaseResponseDto): void {
    this.isTypingSubject.next(false);

    let botResponse = '';

    if (response.success && response.testCases) {
      botResponse = response.testCases;

      // Agregar información de metadatos si está disponible
      if (response.metadata) {
        const tokensInfo = response.metadata.tokensUsed
          ? ` (${response.metadata.tokensUsed.total} tokens)`
          : '';
        botResponse += `\n\n---\n*Procesado con ${response.metadata.modelUsed}${tokensInfo}*`;

        if (response.metadata.fileName) {
          botResponse += `\n*Archivo: ${response.metadata.fileName}*`;
        }
      }
    } else {
      botResponse = response.error || 'No se pudieron generar casos de prueba. Por favor intenta de nuevo.';
    }

    const botMessage: ChatMessage = {
      type: 'bot',
      content: botResponse,
      timestamp: new Date()
    };

    const currentMessages = this.messagesSubject.value;
    this.messagesSubject.next([...currentMessages, botMessage]);
  }

  /**
   * Maneja errores del backend
   */
  private handleBackendError(error: any): void {
    this.isTypingSubject.next(false);

    let errorMessage = 'Hubo un problema al conectar con el servidor. ';

    if (error.status === 0) {
      errorMessage += 'Verifica que el backend esté corriendo en http://localhost:3000';
    } else if (error.status === 413) {
      errorMessage += 'El archivo es demasiado grande.';
    } else if (error.status === 415) {
      errorMessage += 'Formato de archivo no soportado.';
    } else {
      errorMessage += `Error: ${error.message || 'Desconocido'}`;
    }

    const botMessage: ChatMessage = {
      type: 'bot',
      content: errorMessage,
      timestamp: new Date()
    };

    const currentMessages = this.messagesSubject.value;
    this.messagesSubject.next([...currentMessages, botMessage]);
  }

  /**
   * Manejo centralizado de errores HTTP
   */
  private handleError(error: HttpErrorResponse): Observable<never> {
    console.error('Error en la petición HTTP:', error);
    return throwError(() => error);
  }

  /**
   * Limpia todos los mensajes (útil para reset)
   */
  clearMessages(): void {
    this.messagesSubject.next([]);
    this.showWelcomeSubject.next(true);
  }
}
