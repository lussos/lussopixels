import { Directive, computed, input } from '@angular/core';

export type ButtonVariant = 'primary' | 'secondary';

const BASE =
  'inline-flex min-h-11 items-center justify-center rounded-lg border px-5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring';

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'border-transparent bg-accent text-accent-foreground hover:bg-accent-hover active:bg-accent-active',
  secondary: 'border-subtle bg-surface text-foreground hover:border-muted active:bg-surface-active',
};

/** Styles a native link as a button. It stays an `<a>` because it navigates. */
@Directive({
  selector: 'a[appButtonLink]',
  host: { '[class]': 'classes()' },
})
export class ButtonLink {
  readonly variant = input<ButtonVariant>('secondary');

  protected readonly classes = computed(() => `${BASE} ${VARIANTS[this.variant()]}`);
}
