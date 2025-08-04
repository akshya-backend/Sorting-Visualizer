// js/algorithms/insertion-sort.js
export class InsertionSort {
    constructor(visualizer) {
        this.visualizer = visualizer;
    }

    async sort() {
        const array = this.visualizer.array;
        const n = array.length;

        for (let i = 1; i < n; i++) {
            if (!this.visualizer.isPlaying) return;

            const key = array[i];
            let j = i - 1;

            this.visualizer.domHelpers.updateStatus('Sorting', `Inserting ${key} at correct position`);
            this.visualizer.animations.renderArray([i], { [i]: 'pivot' });
            await this.visualizer.animations.stepDelay();

            while (j >= 0 && array[j] > key) {
                if (!this.visualizer.isPlaying) return;

                // Show comparison
                this.visualizer.animations.renderArray([j, j + 1], { [j]: 'comparing', [j + 1]: 'swapping' });
                this.visualizer.comparisons++;
                this.visualizer.domHelpers.updateMetrics();
                await this.visualizer.animations.stepDelay();

                // Move element
                array[j + 1] = array[j];
                this.visualizer.swaps++;
                this.visualizer.domHelpers.updateMetrics();
                j--;
            }

            array[j + 1] = key;

            // Show sorted portion
            const sortedStates = {};
            for (let k = 0; k <= i; k++) {
                sortedStates[k] = 'sorted';
            }
            this.visualizer.animations.renderArray([], sortedStates);
            await this.visualizer.animations.stepDelay();
        }

        // Mark all as sorted
        const allSorted = {};
        for (let i = 0; i < n; i++) {
            allSorted[i] = 'sorted';
        }
        this.visualizer.animations.renderArray([], allSorted);
    }
}
