import './style.css';

import Application from './Application/Application';
import { isSoftwareRenderer } from './Application/Utils/Gpu';

/**
 * Without a GPU (virtual machines, missing drivers) the room runs at a few
 * frames per second. Offer the desktop on its own instead; ?3d forces the room.
 */
function offerLiteMode(): boolean {
    if (!isSoftwareRenderer() || new URLSearchParams(location.search).has('3d')) return false;
    const box = document.createElement('div');
    box.id = 'lite-prompt';
    box.innerHTML = `
        <div>
            <p><b>Muhammad Huzafa · Portfolio</b></p>
            <p>This browser has no graphics acceleration, so the 3D room would run very slowly here.</p>
            <p>
                <a href="os/">Open huzafaOS directly</a>
                <a href="?3d">Load the 3D room anyway</a>
            </p>
        </div>`;
    document.body.appendChild(box);
    return true;
}

if (!offerLiteMode()) {
    const app: Application = new Application();
}
