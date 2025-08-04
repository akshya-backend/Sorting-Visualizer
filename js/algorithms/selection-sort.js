// js/algorithms/selection-sort.js
export class SelectionSort {
    constructor(visualizer) {
        this.visualizer = visualizer;
    }

    async sort() {
        const array = this.visualizer.array;
        const n = array.length;

        for (let i = 0; i < n - 1; i++) {
            let minIdx = i;
            this.visualizer.domHelpers.updateStatus('Sorting', `Finding minimum starting from position ${i}`);

            // Show current position
            this.visualizer.animations.renderArray([i], { [i]: 'pivot' });
            await this.visualizer.animations.stepDelay();

            for (let j = i + 1; j < n; j++) {
                if (!this.visualizer.isPlaying) return;

                // Show comparison
                this.visualizer.animations.renderArray([i, j, minIdx], { 
                    [i]: 'pivot', 
                    [j]: 'comparing', 
                    [minIdx]: minIdx !== i ? 'comparing' : 'pivot'
                });
                this.visualizer.comparisons++;
                this.visualizer.domHelpers.updateMetrics();
                await this.visualizer.animations.stepDelay();

                if (array[j] < array[minIdx]) {
                    minIdx = j;
                }
            }

            // Swap if needed
            if (minIdx !== i) {
                this.visualizer.animations.renderArray([i, minIdx], { [i]: 'swapping', [minIdx]: 'swapping' });
                await this.visualizer.animations.sleep(this.visualizer.sortSpeed * 0.5);

                [array[i], array[minIdx]] = [array[minIdx], array[i]];
                this.visualizer.swaps++;
                this.visualizer.domHelpers.updateMetrics();
                await this.visualizer.animations.stepDelay();
            }

            // Mark as sorted
            const sortedStates = {};
            for (let k = 0; k <= i; k++) {
                sortedStates[k] = 'sorted';
            }
            this.visualizer.animations.renderArray([], sortedStates);
            await this.visualizer.animations.stepDelay();
        }

        // Mark last element as sorted
        const allSorted = {};
        for (let i = 0; i < n; i++) {
            allSorted[i] = 'sorted';
        }
        this.visualizer.animations.renderArray([], allSorted);
    }
}
