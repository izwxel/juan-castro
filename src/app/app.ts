import { Component } from '@angular/core';
import { PROFILE } from './data/profile';
import { Hero } from './sections/hero';
import { About } from './sections/about';
import { Skills } from './sections/skills';
import { Projects } from './sections/projects';
import { Experience } from './sections/experience';
import { Testimonials } from './sections/testimonials';
import { Contact } from './sections/contact';

@Component({
  selector: 'app-root',
  imports: [Hero, About, Skills, Projects, Experience, Testimonials, Contact],
  template: `
    <header class="nav">
      <div class="wrap nav-in">
        <a class="brand" href="#inicio">{{ p.name }}</a>
        <nav aria-label="Principal">
          <a href="#proyectos">Proyectos</a>
          <a href="#stack">Habilidades</a>
          <a href="#experiencia">Experiencia</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </div>
    </header>
    <main>
      <app-hero />
      <app-about />
      <app-skills />
      <app-projects />
      @defer (on viewport) {
        <app-experience />
        <app-testimonials />
        <app-contact />
      } @placeholder {
        <div style="min-height: 60vh"></div>
      }
    </main>
    <footer class="wrap foot">
      <span>© {{ year }} {{ p.name }}</span>
      <span>
        @if (p.whatsapp) { <a [href]="p.whatsapp" target="_blank" rel="noopener noreferrer">WhatsApp</a> }
        @if (p.github) { <a [href]="p.github" target="_blank" rel="noopener noreferrer">GitHub</a> }
        @if (p.linkedin) { <a [href]="p.linkedin" target="_blank" rel="noopener noreferrer">LinkedIn</a> }
        <a [href]="'mailto:' + p.email">Correo</a>
      </span>
    </footer>
  `,
})
export class App {
  protected readonly p = PROFILE;
  protected readonly year = new Date().getFullYear();
}
