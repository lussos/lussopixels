import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonLink } from '../../ui/button-link';

@Component({
  selector: 'app-not-found',
  imports: [ButtonLink, RouterLink],
  template: `
    <div class="py-24">
      <p class="text-sm font-medium text-muted tabular-nums">404</p>
      <h1 class="mt-4 text-4xl font-semibold tracking-tight text-balance">
        This page is not here.
      </h1>
      <p class="mt-4 text-muted">It may have moved when the site was rebuilt.</p>
      <a appButtonLink variant="primary" routerLink="/" class="mt-8">Go to the home page</a>
    </div>
  `,
})
export class NotFound {}
