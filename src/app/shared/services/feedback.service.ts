import { Injectable, signal } from '@angular/core';

export type FeedbackTipo = 'success' | 'error' | 'info';

export interface FeedbackMensagem {
  tipo: FeedbackTipo;
  texto: string;
}

@Injectable({
  providedIn: 'root',
})
export class FeedbackService {
  mensagem = signal<FeedbackMensagem | null>(null);
  private timeoutId?: ReturnType<typeof setTimeout>;

  exibir(tipo: FeedbackTipo, texto: string): void {
    this.limparTimeout();
    this.mensagem.set({ tipo, texto });

    this.timeoutId = setTimeout(() => {
      this.limpar();
    }, 3000);
  }

  sucesso(texto: string): void {
    this.exibir('success', texto);
  }

  erro(texto: string): void {
    this.exibir('error', texto);
  }

  informacao(texto: string): void {
    this.exibir('info', texto);
  }

  limpar(): void {
    this.limparTimeout();
    this.mensagem.set(null);
  }

  private limparTimeout(): void {
    if (!this.timeoutId) {
      return;
    }

    clearTimeout(this.timeoutId);
    this.timeoutId = undefined;
  }
}
