import { Component } from '@angular/core';
import { EDUCATION, JOBS } from '../data/profile';

@Component({
  selector: 'app-experience',
  template: `
    <section class="block" id="experiencia">
      <div class="wrap split">
        <h2>Experiencia</h2>
        <div>
          <ol class="timeline">
            @for (j of jobs; track j.company) {
              <li>
                <span class="muted">{{ j.period }}</span>
                <h3>{{ j.role }}, {{ j.company }}</h3>
                <ul class="wins">@for (w of j.wins; track w) { <li>{{ w }}</li> }</ul>
              </li>
            }
          </ol>
          <h3 class="sub">Educación y certificaciones</h3>
          <ul class="plain">@for (e of education; track e) { <li>{{ e }}</li> }</ul>
        </div>
      </div>
    </section>
  `,
})
export class Experience {
  protected readonly jobs = JOBS;
  protected readonly education = EDUCATION;
}
