import './main.css';
import { box } from './web3/connect';

import * as home from './pages/home';
import { toggleNavbar } from './componants/navbar';

box.safeRenderApp(renderApp);

async function renderApp(wallet) {
    const path = window.location.pathname;
    if (path === "/") { home.render(wallet); }
}

window.toggleNavbar = toggleNavbar;