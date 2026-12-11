import { Component } from '@angular/core';
import { SKILLS } from '../data/profile';

@Component({
  selector: 'app-skills',
  template: `
    <section class="block" id="stack">
      <div class="wrap split">
        <h2>Stack</h2>
        <div class="skills">
          @for (g of groups; track g.group) {
            <div>
              <h3>{{ g.group }}</h3>
              <ul class="plain">
                @for (s of g.items; track s.name) {
                  <li><span>{{ s.name }}</span><span class="muted">{{ s.level }}</span></li>
                }
              </ul>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class Skills {
  protected readonly groups = SKILLS;
}
