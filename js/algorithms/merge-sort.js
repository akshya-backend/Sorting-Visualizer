// js/algorithms/merge-sort.js
export class MergeSort {
    constructor(visualizer) {
        this.visualizer = visualizer;
    }

    async sort() {
        await this.mergeSortHelper(0, this.visualizer.array.length - 1);
        
        // Mark all as sorted
        const allSorted = {};
        for (let i = 0; i < this.visualizer.array.length; i++) {
            allSorted[i] = 'sorted';
        }
        this.visualizer.animations.renderArray([], allSorted);
    }

    async mergeSortHelper(left, right) {
        if (left >= right) return;
        if (!this.visualizer.isPlaying) return;

        const mid = Math.floor((left + right) / 2);

        this.visualizer.domHelpers.updateStatus('Sorting', `Dividing: [${left}-${mid}] and [${mid + 1}-${right}]`);

        // Show division
        const divisionStates = {};
        for (let i = left; i <= right; i++) {
            divisionStates[i] = i <= mid ? 'comparing' : 'pivot';
        }
        this.visualizer.animations.renderArray([], divisionStates);
        await this.visualizer.animations.stepDelay();

        await this.mergeSortHelper(left, mid);
        await this.mergeSortHelper(mid + 1, right);
        await this.merge(left, mid, right);
    }

    async merge(left, mid, right) {
        const array = this.visualizer.array;
        const leftArr = array.slice(left, mid + 1);
        const rightArr = array.slice(mid + 1, right + 1);

        let i = 0, j = 0, k = left;

        this.visualizer.domHelpers.updateStatus('Sorting', `Merging [${left}-${mid}] with [${mid + 1}-${right}]`);

        while (i < leftArr.length && j < rightArr.length) {
            if (!this.visualizer.isPlaying) return;

            this.visualizer.comparisons++;
            this.visualizer.domHelpers.updateMetrics();

            this.visualizer.animations.renderArray([k], { [k]: 'swapping' });
            await this.visualizer.animations.stepDelay();

            if (leftArr[i] <= rightArr[j]) {
                array[k] = leftArr[i];
                i++;
            } else {
                array[k] = rightArr[j];
                j++;
            }
            k++;
        }

        while (i < leftArr.length) {
            if (!this.visualizer.isPlaying) return;
            array[k] = leftArr[i];
            i++;
            k++;
        }

        while (j < rightArr.length) {
            if (!this.visualizer.isPlaying) return;
            array[k] = rightArr[j];
            j++;
            k++;
        }

        // Show merged result
        const mergedStates = {};
        for (let i = left; i <= right; i++) {
            mergedStates[i] = 'sorted';
        }
        this.visualizer.animations.renderArray([], mergedStates);
        await this.visualizer.animations.stepDelay();
    }
}
