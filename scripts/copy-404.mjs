// GitHub Pages serves /404.html for unknown paths. Angular prerenders the route to /404/index.html.
import { copyFileSync } from 'node:fs';

copyFileSync('dist/lussopixels/browser/404/index.html', 'dist/lussopixels/browser/404.html');
