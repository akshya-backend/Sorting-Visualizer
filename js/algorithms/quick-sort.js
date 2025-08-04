// js/algorithms/quick-sort.js
export class QuickSort {
    constructor(visualizer) {
        this.visualizer = visualizer;
    }

    async sort() {
        await this.quickSortHelper(0, this.visualizer.array.length - 1);
        
        // Mark all as sorted
        const allSorted = {};
        for (let i = 0; i < this.visualizer.array.length; i++) {
            allSorted[i] = 'sorted';
        }
        this.visualizer.animations.renderArray([], allSorted);
    }

    async quickSortHelper(low, high) {
        if (low < high) {
            if (!this.visualizer.isPlaying) return;

            const pi = await this.partition(low, high);
            await this.quickSortHelper(low, pi - 1);
            await this.quickSortHelper(pi + 1, high);
        }
    }

    async partition(low, high) {
        const array = this.visualizer.array;
        const pivot = array[high];
        let i = low - 1;

        this.visualizer.domHelpers.updateStatus('Sorting', `Partitioning around pivot ${pivot}`);
        this.visualizer.animations.renderArray([high], { [high]: 'pivot' });
        await this.visualizer.animations.stepDelay();

        for (let j = low; j < high; j++) {
            if (!this.visualizer.isPlaying) return low;

            // Show comparison
            this.visualizer.animations.renderArray([j, high], { [j]: 'comparing', [high]: 'pivot' });
            this.visualizer.comparisons++;
            this.visualizer.domHelpers.updateMetrics();
            await this.visualizer.animations.stepDelay();

            if (array[j] < pivot) {
                i++;
                if (i !== j) {
                    this.visualizer.animations.renderArray([i, j], { [i]: 'swapping', [j]: 'swapping', [high]: 'pivot' });
                    [array[i], array[j]] = [array[j], array[i]];
                    this.visualizer.swaps++;
                    this.visualizer.domHelpers.updateMetrics();
                    await this.visualizer.animations.stepDelay();
                }
            }
        }

        // Place pivot
        this.visualizer.animations.renderArray([i + 1, high], { [i + 1]: 'swapping', [high]: 'swapping' });
        [array[i + 1], array[high]] = [array[high], array[i + 1]];
        this.visualizer.swaps++;
        this.visualizer.domHelpers.updateMetrics();
        await this.visualizer.animations.stepDelay();

        return i + 1;
    }
}
