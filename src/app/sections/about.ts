import { Component } from '@angular/core';
import { PROFILE } from '../data/profile';

@Component({
  selector: 'app-about',
  template: `
    <section class="block" id="sobre-mi">
      <div class="wrap split">
        <h2>Sobre mí</h2>
        <div class="prose">
          @for (t of p.about; track $index) { <p>{{ t }}</p> }
        </div>
      </div>
    </section>
  `,
})
export class About {
  protected readonly p = PROFILE;
}
