// js/visualizer.js
import { DOMHelpers } from './utils/dom-helpers.js';
import { Timer } from './utils/timer.js';
import { Animations } from './utils/animations.js';
import { BubbleSort } from './algorithms/bubble-sort.js';
import { SelectionSort } from './algorithms/selection-sort.js';
import { InsertionSort } from './algorithms/insertion-sort.js';
import { MergeSort } from './algorithms/merge-sort.js';
import { QuickSort } from './algorithms/quick-sort.js';
import { HeapSort } from './algorithms/heap-sort.js';

export class SortingVisualizer {
    constructor() {
        // Array properties
        this.array = [];
        this.arraySize = 20;
        this.minValue = 10;
        this.maxValue = 30;
        this.sortSpeed = 700;
        
        // State management
        this.isPlaying = false;
        this.isPaused = false;
        
        // Metrics
        this.comparisons = 0;
        this.swaps = 0;
        this.steps = 0;
        
        // Initialize utilities
        this.domHelpers = new DOMHelpers(this);
        this.timer = new Timer(this);
        this.animations = new Animations(this);
        
        // Initialize algorithms
        this.algorithms = {
            bubble: new BubbleSort(this),
            selection: new SelectionSort(this),
            insertion: new InsertionSort(this),
            merge: new MergeSort(this),
            quick: new QuickSort(this),
            heap: new HeapSort(this)
        };
        
        // Initialize
        this.domHelpers.initializeElements();
        this.domHelpers.attachEventListeners();
        this.generateArray();
        this.updateSpeedDisplay();
    }

    updateSpeedDisplay() {
        const sliderValue = parseInt(this.domHelpers.speedInput.value);
        this.sortSpeed = 1550 - (sliderValue * 15);
        this.domHelpers.speedValue.textContent = `${this.sortSpeed}ms`;
    }

    generateArray() {
        if (this.isPlaying) return;
        
        this.resetMetrics();
        this.array = Array.from({ length: this.arraySize }, () =>
            Math.floor(Math.random() * (this.maxValue - this.minValue + 1)) + this.minValue
        );
        
        this.animations.renderArray();
        this.domHelpers.updateStatus('Ready', 'New array generated');
    }

    useCustomArray() {
        const input = this.domHelpers.customInput.value.trim();
        if (!input) {
            alert('Please enter array elements');
            return;
        }
        
        const elements = input.split(',')
            .map(num => parseInt(num.trim()))
            .filter(num => !isNaN(num) && num >= 1 && num <= 200);
        
        if (elements.length < 5) {
            alert('Please enter at least 5 valid numbers (1-200)');
            return;
        }
        
        if (elements.length > 30) {
            alert('Maximum 50 elements allowed');
            return;
        }
        
        this.array = elements;
        this.arraySize = elements.length;
        this.domHelpers.sizeInput.value = this.arraySize;
        this.domHelpers.sizeValue.textContent = this.arraySize;
        
        this.animations.renderArray();
        this.resetMetrics();
        this.domHelpers.updateStatus('Ready', 'Custom array loaded');
    }

    async togglePlayPause() {
        if (!this.isPlaying && !this.isPaused) {
            await this.startSorting();
        } else if (this.isPlaying) {
            this.pauseSorting();
        } else if (this.isPaused) {
            this.resumeSorting();
        }
    }

    async startSorting() {
        this.isPlaying = true;
        this.isPaused = false;
        this.timer.start();
        
        this.domHelpers.updatePlayPauseButton();
        this.domHelpers.disableControls();
        this.domHelpers.updateStatus('Sorting', 'Initializing...');
        
        const algorithm = this.domHelpers.algorithmSelect.value;
        
        try {
            await this.runAlgorithm(algorithm);
            this.completeSorting();
        } catch (error) {
            console.error('Sorting error:', error);
            this.handleError();
        }
    }

    async runAlgorithm(algorithm) {
        if (this.algorithms[algorithm]) {
            return await this.algorithms[algorithm].sort();
        }
        throw new Error(`Unknown algorithm: ${algorithm}`);
    }

    pauseSorting() {
        this.isPlaying = false;
        this.isPaused = true;
        this.timer.stop();
        this.domHelpers.updatePlayPauseButton();
        this.domHelpers.enableControls();
        this.domHelpers.updateStatus('Paused', 'Sorting paused');
    }

    resumeSorting() {
        this.isPlaying = true;
        this.isPaused = false;
        this.timer.start();
        this.domHelpers.updatePlayPauseButton();
        this.domHelpers.disableControls();
        this.domHelpers.updateStatus('Sorting', 'Resuming...');
    }

    completeSorting() {
        this.isPlaying = false;
        this.isPaused = false;
        this.timer.stop();
        this.domHelpers.updatePlayPauseButton();
        this.domHelpers.enableControls();
        this.domHelpers.updateStatus('Completed', 'Array successfully sorted! 🎉');
    }

    handleError() {
        this.isPlaying = false;
        this.isPaused = false;
        this.timer.stop();
        this.domHelpers.updatePlayPauseButton();
        this.domHelpers.enableControls();
        this.domHelpers.updateStatus('Error', 'Sorting failed');
    }

    resetVisualization() {
        this.isPlaying = false;
        this.isPaused = false;
        this.timer.stop();
        this.resetMetrics();
        this.animations.renderArray();
        this.domHelpers.updatePlayPauseButton();
        this.domHelpers.enableControls();
        this.domHelpers.updateStatus('Ready', 'Reset complete');
    }

    resetMetrics() {
        this.comparisons = 0;
        this.swaps = 0;
        this.steps = 0;
        this.timer.reset();
        this.domHelpers.updateMetrics();
    }
}
