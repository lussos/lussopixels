import { Component, computed, input } from '@angular/core';

/** A titled page section: heading in the first column, content beside it from `md` up. */
@Component({
  selector: 'app-section',
  template: `
    <section
      [id]="anchor()"
      [attr.aria-labelledby]="headingId()"
      class="grid gap-4 border-t border-subtle py-12 md:grid-cols-4 md:gap-8"
    >
      <h2 [id]="headingId()" class="text-sm font-semibold text-muted">{{ heading() }}</h2>
      <div class="min-w-0 md:col-span-3">
        <ng-content />
      </div>
    </section>
  `,
  host: { class: 'block' },
})
export class Section {
  readonly heading = input.required<string>();
  readonly anchor = input.required<string>();

  protected readonly headingId = computed(() => `${this.anchor()}-heading`);
}
