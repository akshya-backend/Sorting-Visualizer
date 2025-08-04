// js/algorithms/heap-sort.js
export class HeapSort {
    constructor(visualizer) {
        this.visualizer = visualizer;
    }

    async sort() {
        const n = this.visualizer.array.length;

        // Build max heap
        this.visualizer.domHelpers.updateStatus('Sorting', 'Building max heap...');
        for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
            await this.heapify(n, i);
        }

        // Extract elements
        for (let i = n - 1; i > 0; i--) {
            if (!this.visualizer.isPlaying) return;

            // Move root to end
            this.visualizer.animations.renderArray([0, i], { [0]: 'swapping', [i]: 'swapping' });
            [this.visualizer.array[0], this.visualizer.array[i]] = [this.visualizer.array[i], this.visualizer.array[0]];
            this.visualizer.swaps++;
            this.visualizer.domHelpers.updateMetrics();
            await this.visualizer.animations.stepDelay();

            // Mark as sorted
            const sortedStates = {};
            for (let j = i; j < n; j++) {
                sortedStates[j] = 'sorted';
            }
            this.visualizer.animations.renderArray([], sortedStates);
            await this.visualizer.animations.stepDelay();

            await this.heapify(i, 0);
        }

        // Mark all as sorted
        const allSorted = {};
        for (let i = 0; i < n; i++) {
            allSorted[i] = 'sorted';
        }
        this.visualizer.animations.renderArray([], allSorted);
    }

    async heapify(n, i) {
        const array = this.visualizer.array;
        let largest = i;
        const left = 2 * i + 1;
        const right = 2 * i + 2;

        this.visualizer.animations.renderArray([i], { [i]: 'pivot' });
        await this.visualizer.animations.stepDelay();

        if (left < n) {
            this.visualizer.animations.renderArray([i, left], { [i]: 'pivot', [left]: 'comparing' });
            this.visualizer.comparisons++;
            this.visualizer.domHelpers.updateMetrics();
            await this.visualizer.animations.stepDelay();

            if (array[left] > array[largest]) {
                largest = left;
            }
        }

        if (right < n) {
            this.visualizer.animations.renderArray([i, right], { [i]: 'pivot', [right]: 'comparing' });
            this.visualizer.comparisons++;
            this.visualizer.domHelpers.updateMetrics();
            await this.visualizer.animations.stepDelay();

            if (array[right] > array[largest]) {
                largest = right;
            }
        }

        if (largest !== i) {
            this.visualizer.animations.renderArray([i, largest], { [i]: 'swapping', [largest]: 'swapping' });
            [array[i], array[largest]] = [array[largest], array[i]];
            this.visualizer.swaps++;
            this.visualizer.domHelpers.updateMetrics();
            await this.visualizer.animations.stepDelay();

            await this.heapify(n, largest);
        }
    }
}
