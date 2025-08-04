// js/utils/animations.js
export class Animations {
    constructor(visualizer) {
        this.visualizer = visualizer;
    }

    renderArray(highlightIndices = [], states = {}) {
        this.visualizer.domHelpers.arrayContainer.innerHTML = '';
        
        if (this.visualizer.array.length === 0) return;
        
        const maxValue = Math.max(...this.visualizer.array);
        const containerHeight = 250;
        const containerWidth = this.visualizer.domHelpers.arrayContainer.clientWidth || 800;
        const barWidth = Math.max(15, Math.min(35, (containerWidth - 40) / this.visualizer.arraySize));
        
        this.visualizer.array.forEach((value, index) => {
            // Create bar container
            const barContainer = document.createElement('div');
            barContainer.className = 'bar-container';
            barContainer.style.width = `${barWidth}px`;
            
            // Create the actual bar
            const bar = document.createElement('div');
            bar.className = 'bar';
            
            // Calculate height
            const heightPercentage = (value / maxValue);
            const barHeight = Math.max(30, heightPercentage * containerHeight);
            bar.style.height = `${barHeight}px`;
            bar.style.width = '100%';
            
            // Create value label
            const valueLabel = document.createElement('div');
            valueLabel.className = 'bar-value';
            valueLabel.textContent = value;
            
            // Create index label
            const indexLabel = document.createElement('div');
            indexLabel.className = 'bar-index';
            indexLabel.textContent = index;
            
            // Apply state classes
            if (states[index]) {
                bar.classList.add(states[index]);
            } else if (highlightIndices.includes(index)) {
                bar.classList.add('comparing');
            } else {
                bar.classList.add('unsorted');
            }
            
            // Assemble the bar
            bar.appendChild(valueLabel);
            barContainer.appendChild(bar);
            barContainer.appendChild(indexLabel);
            this.visualizer.domHelpers.arrayContainer.appendChild(barContainer);
        });
    }

    async sleep(ms) {
        return new Promise(resolve => {
            const checkPause = () => {
                if (!this.visualizer.isPaused) {
                    setTimeout(resolve, ms);
                } else {
                    setTimeout(checkPause, 100);
                }
            };
            checkPause();
        });
    }

    async stepDelay() {
        this.visualizer.steps++;
        this.visualizer.domHelpers.updateMetrics();
        await this.sleep(this.visualizer.sortSpeed);

        while (this.visualizer.isPaused && !this.visualizer.isPlaying) {
            await this.sleep(100);
        }
    }
}
