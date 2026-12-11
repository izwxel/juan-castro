import { Component } from '@angular/core';
import { PROFILE } from '../data/profile';

@Component({
  selector: 'app-hero',
  template: `
    <section class="wrap hero" id="inicio">
      <div class="hero-copy">
        <h1 class="name">
          @for (w of words; track $index) { <span><span class="rise" [style.animation-delay.ms]="$index * 120">{{ w }}</span></span> }
        </h1>
        <p class="role">{{ p.title }}</p>
        <p class="pitch">{{ p.pitch }}</p>
        <div class="actions">
          <a class="btn" href="#contacto">Hablemos</a>
          <a class="btn whatsapp" [href]="p.whatsapp" target="_blank" rel="noopener noreferrer">Escríbeme por WhatsApp</a>
          @if (p.github) { <a class="btn ghost" [href]="p.github" target="_blank" rel="noopener noreferrer">Ver código en GitHub</a> }
          @if (p.cvUrl) { <a class="btn ghost" [href]="p.cvUrl" download>Descargar CV</a> }
        </div>
      </div>
      <div class="hero-portrait">
        <img class="profile-photo" src="juan-castro.png" alt="Retrato de Juan I. Castro L." />
        <span class="photo-caption">Juan I. Castro L.</span>
      </div>
    </section>
  `,
})
export class Hero {
  protected readonly p = PROFILE;
  protected readonly words = PROFILE.name.split(' ');
}
