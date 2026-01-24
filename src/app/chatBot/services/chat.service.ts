import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { ChatMessage } from '../interfaces/message.interface';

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

  constructor() { }

  /**
   * Envía un mensaje del usuario y simula respuesta del bot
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

    // Simular respuesta del bot
    this.simulateResponse(text, file !== undefined);
  }

  /**
   * Simula la respuesta del bot con delay
   */
  private simulateResponse(userMsg: string, hasFile: boolean): void {
    this.isTypingSubject.next(true);

    setTimeout(() => {
      let botResponse = '';
      const fileName = hasFile ? 'documento adjunto' : '';

      if (hasFile) {
        botResponse = `He analizado el documento "${fileName}". Basándome en los requerimientos identificados, he generado los siguientes casos de prueba:

**Casos de Prueba Generados:**

1. **CP-001: Validación de Login**
   - Precondición: Usuario registrado en el sistema
   - Pasos: Ingresar credenciales válidas y hacer clic en "Iniciar Sesión"
   - Resultado esperado: El usuario accede al dashboard principal
   - Prioridad: Alta

2. **CP-002: Validación de campos obligatorios**
   - Precondición: Formulario de registro abierto
   - Pasos: Intentar enviar formulario sin completar campos requeridos
   - Resultado esperado: Sistema muestra mensajes de error específicos
   - Prioridad: Alta

3. **CP-003: Carga de archivos**
   - Precondición: Usuario autenticado
   - Pasos: Seleccionar archivo dentro de los límites permitidos
   - Resultado esperado: Archivo se carga exitosamente con confirmación visual
   - Prioridad: Media

¿Necesitas que profundice en algún caso específico o genere casos adicionales?`;
      } else if (userMsg.toLowerCase().includes('hola') || userMsg.toLowerCase().includes('holi')) {
        botResponse = '¡Hola! Soy DanIA, tu asistente para generar casos de prueba. Puedes compartirme un requerimiento de usuario o historia de usuario en formato PDF, TXT o DOC, y te ayudaré a crear casos de prueba detallados. ¿En qué puedo ayudarte hoy?';
      } else if (userMsg.toLowerCase().includes('ayuda') || userMsg.toLowerCase().includes('help')) {
        botResponse = `Puedo ayudarte de las siguientes formas:

• Analizar documentos de requerimientos (PDF, TXT, DOC)
• Generar casos de prueba basados en historias de usuario
• Crear escenarios de prueba positivos y negativos
• Sugerir datos de prueba relevantes

Simplemente adjunta tu documento usando el ícono 📎 o descríbeme el requerimiento.`;
      } else {
        botResponse = `Entiendo que necesitas ayuda con: "${userMsg}". Para generar casos de prueba más precisos, te recomiendo adjuntar el documento de requerimientos usando el botón de archivo 📎.

Si prefieres, también puedes describir los requerimientos aquí y trabajaremos juntos para crear los casos de prueba necesarios.`;
      }

      const botMessage: ChatMessage = {
        type: 'bot',
        content: botResponse,
        timestamp: new Date()
      };

      const currentMessages = this.messagesSubject.value;
      this.messagesSubject.next([...currentMessages, botMessage]);
      this.isTypingSubject.next(false);
    }, 1500);
  }

  /**
   * Limpia todos los mensajes (útil para reset)
   */
  clearMessages(): void {
    this.messagesSubject.next([]);
    this.showWelcomeSubject.next(true);
  }

}
