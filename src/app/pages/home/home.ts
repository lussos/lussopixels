import { Component } from '@angular/core';
import { profile } from '../../content/profile';
import { ButtonLink } from '../../ui/button-link';
import { Section } from '../../ui/section';
import { TextLink } from '../../ui/text-link';

@Component({
  selector: 'app-home',
  imports: [ButtonLink, Section, TextLink],
  templateUrl: './home.html',
})
export class Home {
  protected readonly profile = profile;
}
