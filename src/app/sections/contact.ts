import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PROFILE } from '../data/profile';
import { PortfolioService } from '../services/portfolio.service';

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  template: `
    <section class="block" id="contacto">
      <div class="wrap split">
        <h2>Contacto</h2>
        <div class="contact">
          <p class="prose">Estoy abierto a oportunidades de práctica, colaboración y aprendizaje. Puedes comunicarte conmigo por WhatsApp o correo.</p>
          <form (ngSubmit)="send()" #f="ngForm">
            <label>Nombre <input name="name" [(ngModel)]="name" required autocomplete="name" /></label>
            <label>Correo <input name="email" type="email" [(ngModel)]="email" required autocomplete="email" /></label>
            <label>Mensaje <textarea name="message" rows="5" [(ngModel)]="message" required></textarea></label>
            <button class="btn" type="submit" [disabled]="f.invalid || status() === 'sending'">
              {{ status() === 'sending' ? 'Enviando…' : 'Enviar mensaje' }}
            </button>
            <p role="status" class="status">
              @if (status() === 'sent') { Mensaje enviado. Te respondo pronto. }
              @if (status() === 'error') { No se pudo enviar. Escríbeme directo a {{ p.email }}. }
            </p>
          </form>
          <p class="links">
            @if (p.whatsapp) { <a class="contact-whatsapp" [href]="p.whatsapp" target="_blank" rel="noopener noreferrer">WhatsApp</a> }
            @if (p.github) { <a [href]="p.github" target="_blank" rel="noopener noreferrer">GitHub</a> }
            @if (p.linkedin) { <a [href]="p.linkedin" target="_blank" rel="noopener noreferrer">LinkedIn</a> }
            <a [href]="'mailto:' + p.email">{{ p.email }}</a>
            <a [href]="'tel:' + p.phone">{{ p.phone }}</a>
          </p>
        </div>
      </div>
    </section>
  `,
})
export class Contact {
  private readonly service = inject(PortfolioService);
  protected readonly p = PROFILE;
  protected readonly name = signal('');
  protected readonly email = signal('');
  protected readonly message = signal('');
  protected readonly status = signal<'idle' | 'sending' | 'sent' | 'error'>('idle');

  protected async send(): Promise<void> {
    this.status.set('sending');
    try {
      await this.service.sendMessage({ name: this.name(), email: this.email(), message: this.message() });
      this.name.set(''); this.email.set(''); this.message.set('');
      this.status.set('sent');
    } catch {
      this.status.set('error');
    }
  }
}
