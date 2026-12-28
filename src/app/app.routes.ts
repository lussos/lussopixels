import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { NotFound } from './pages/not-found/not-found';

const notFoundTitle = 'Page not found · Lyudmil Dimitrov';

export const routes: Routes = [
  { path: '', component: Home, title: 'Lyudmil Dimitrov · Software engineer' },
  // Prerendered to /404.html, which GitHub Pages serves for unknown paths.
  { path: '404', component: NotFound, title: notFoundTitle },
  { path: '**', component: NotFound, title: notFoundTitle },
];
