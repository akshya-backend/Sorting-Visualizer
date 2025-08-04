// js/utils/timer.js
export class Timer {
    constructor(visualizer) {
        this.visualizer = visualizer;
        this.timeElapsed = 0;
        this.startTime = null;
        this.timeInterval = null;
    }

    start() {
        this.startTime = Date.now();
        this.timeInterval = setInterval(() => {
            this.timeElapsed = Math.floor((Date.now() - this.startTime) / 1000);
            this.visualizer.domHelpers.timeDisplay.textContent = `${this.timeElapsed}s`;
        }, 1000);
    }

    stop() {
        if (this.timeInterval) {
            clearInterval(this.timeInterval);
            this.timeInterval = null;
        }
    }

    reset() {
        this.timeElapsed = 0;
        this.startTime = null;
        if (this.timeInterval) {
            clearInterval(this.timeInterval);
            this.timeInterval = null;
        }
    }
}
