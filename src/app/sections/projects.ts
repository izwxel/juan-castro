import { Component, inject } from '@angular/core';
import { PortfolioService } from '../services/portfolio.service';

@Component({
  selector: 'app-projects',
  template: `
    <section class="block" id="proyectos">
      <div class="wrap">
        <h2>Proyectos</h2>
        @for (p of projects(); track p.id) {
          <article class="project">
            <div>
              <h3>{{ p.title }}</h3>
              <ul class="chips">
                @for (s of p.stack; track s) { <li>{{ s }}</li> }
              </ul>
            </div>
            <dl>
              <dt>Problema</dt><dd>{{ p.problem }}</dd>
              <dt>Mi rol</dt><dd>{{ p.role }}</dd>
              @if (p.result) { <dt>Resultado</dt><dd>{{ p.result }}</dd> }
            </dl>
            <p class="links">
              @if (p.demoUrl) { <a [href]="p.demoUrl" rel="noopener">Ver demo</a> }
              @if (p.repoUrl) { <a [href]="p.repoUrl" rel="noopener">Ver código</a> }
            </p>
          </article>
        }
      </div>
    </section>
  `,
})
export class Projects {
  protected readonly projects = inject(PortfolioService).projects;
}
