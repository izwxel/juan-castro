import { Component, inject } from '@angular/core';
import { PortfolioService } from '../services/portfolio.service';

@Component({
  selector: 'app-testimonials',
  template: `
    @if (items().length) {
    <section class="block" id="testimonios">
      <div class="wrap split">
        <h2>Recomendaciones</h2>
        <div class="quotes">
          @for (t of items(); track t.author) {
            <blockquote>
              <p>{{ t.quote }}</p>
              <footer>{{ t.author }}, <span class="muted">{{ t.role }}</span></footer>
            </blockquote>
          }
        </div>
      </div>
    </section>
    }
  `,
})
export class Testimonials {
  protected readonly items = inject(PortfolioService).testimonials;
}
