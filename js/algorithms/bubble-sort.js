// js/algorithms/bubble-sort.js
export class BubbleSort {
    constructor(visualizer) {
        this.visualizer = visualizer;
    }

    async sort() {
        const array = this.visualizer.array;
        const n = array.length;

        for (let i = 0; i < n - 1; i++) {
            this.visualizer.domHelpers.updateStatus('Sorting', `Pass ${i + 1} of ${n - 1}`);
            
            for (let j = 0; j < n - i - 1; j++) {
                if (!this.visualizer.isPlaying) return;

                // Show comparison
                this.visualizer.animations.renderArray([j, j + 1], { [j]: 'comparing', [j + 1]: 'comparing' });
                this.visualizer.comparisons++;
                this.visualizer.domHelpers.updateMetrics();
                await this.visualizer.animations.stepDelay();

                if (array[j] > array[j + 1]) {
                    // Show swapping
                    this.visualizer.animations.renderArray([j, j + 1], { [j]: 'swapping', [j + 1]: 'swapping' });
                    await this.visualizer.animations.sleep(this.visualizer.sortSpeed * 0.5);

                    // Perform swap
                    [array[j], array[j + 1]] = [array[j + 1], array[j]];
                    this.visualizer.swaps++;
                    this.visualizer.domHelpers.updateMetrics();
                    await this.visualizer.animations.stepDelay();
                }
            }

            // Mark as sorted
            const sortedStates = {};
            for (let k = n - i - 1; k < n; k++) {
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
