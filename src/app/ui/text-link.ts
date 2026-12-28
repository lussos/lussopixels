import { Directive } from '@angular/core';

/** An inline link with a comfortable tap target. */
@Directive({
  selector: 'a[appTextLink]',
  host: {
    class:
      'inline-flex min-h-11 items-center rounded-sm text-accent underline decoration-1 underline-offset-4 transition-colors hover:text-accent-hover hover:decoration-2 active:text-accent-active focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
  },
})
export class TextLink {}
