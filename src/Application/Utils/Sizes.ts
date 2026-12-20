import { isSoftwareRenderer } from './Gpu';
import EventEmitter from './EventEmitter';

export default class Sizes extends EventEmitter {
    width: number;
    height: number;
    pixelRatio: number;

    constructor() {
        super();

        // Setup
        this.width = window.innerWidth;
        this.height = window.innerHeight;
        this.pixelRatio = Math.min(window.devicePixelRatio, maxPixelRatio());

        // Resize event
        window.addEventListener('resize', () => {
            this.width = window.innerWidth;
            this.height = window.innerHeight;
            this.pixelRatio = Math.min(window.devicePixelRatio, maxPixelRatio());

            this.trigger('resize');
        });
    }
}

/** Retina at 2x draws 1.8x the pixels of 1.5x; software GPUs get 1. */
function maxPixelRatio() {
    return isSoftwareRenderer() ? 1 : 1.5;
}
