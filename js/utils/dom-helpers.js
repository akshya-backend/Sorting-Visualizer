// js/utils/dom-helpers.js
export class DOMHelpers {
    constructor(visualizer) {
        this.visualizer = visualizer;
    }

    initializeElements() {
        // Main elements
        this.arrayContainer = document.getElementById('arrayContainer');
        
        // Controls
        this.sizeInput = document.getElementById('sizeInput');
        this.speedInput = document.getElementById('speedInput');
        this.algorithmSelect = document.getElementById('algorithmSelect');
        this.customInput = document.getElementById('customInput');
        
        // Buttons
        this.generateBtn = document.getElementById('generateBtn');
        this.playPauseBtn = document.getElementById('playPauseBtn');
        this.resetBtn = document.getElementById('resetBtn');
        this.useCustomBtn = document.getElementById('useCustom');
        
        // Displays
        this.sizeValue = document.getElementById('sizeValue');
        this.speedValue = document.getElementById('speedValue');
        this.sortStatus = document.getElementById('sortStatus');
        this.currentOp = document.getElementById('currentOp');
        
        // Metrics
        this.comparisonsDisplay = document.getElementById('comparisons');
        this.swapsDisplay = document.getElementById('swaps');
        this.stepsDisplay = document.getElementById('steps');
        this.timeDisplay = document.getElementById('timeElapsed');
    }

    attachEventListeners() {
        // Controls
        this.generateBtn.addEventListener('click', () => this.visualizer.generateArray());
        this.playPauseBtn.addEventListener('click', () => this.visualizer.togglePlayPause());
        this.resetBtn.addEventListener('click', () => this.visualizer.resetVisualization());
        this.useCustomBtn.addEventListener('click', () => this.visualizer.useCustomArray());
        
        // Sliders
        this.sizeInput.addEventListener('input', () => {
            this.visualizer.arraySize = parseInt(this.sizeInput.value);
            this.sizeValue.textContent = this.visualizer.arraySize;
            if (!this.visualizer.isPlaying && !this.visualizer.isPaused) {
                this.visualizer.generateArray();
            }
        });
        
        this.speedInput.addEventListener('input', () => {
            this.visualizer.updateSpeedDisplay();
        });
        
        // Algorithm change
        this.algorithmSelect.addEventListener('change', () => {
            if (!this.visualizer.isPlaying && !this.visualizer.isPaused) {
                this.visualizer.resetMetrics();
            }
        });
    }

    updatePlayPauseButton() {
        const icon = this.playPauseBtn.querySelector('i');
        const textNode = this.playPauseBtn.childNodes[this.playPauseBtn.childNodes.length - 1];

        if (this.visualizer.isPlaying) {
            icon.className = 'fas fa-pause';
            textNode.textContent = ' Pause';
            this.playPauseBtn.className = 'btn btn-warning';
        } else if (this.visualizer.isPaused) {
            icon.className = 'fas fa-play';
            textNode.textContent = ' Resume';
            this.playPauseBtn.className = 'btn btn-success';
        } else {
            icon.className = 'fas fa-play';
            textNode.textContent = ' Start';
            this.playPauseBtn.className = 'btn btn-success';
        }
    }

    enableControls() {
        this.generateBtn.disabled = false;
        this.sizeInput.disabled = false;
        this.algorithmSelect.disabled = false;
        this.useCustomBtn.disabled = false;
    }

    disableControls() {
        this.generateBtn.disabled = true;
        this.sizeInput.disabled = true;
        this.algorithmSelect.disabled = true;
        this.useCustomBtn.disabled = true;
    }

    updateMetrics() {
        this.comparisonsDisplay.textContent = this.visualizer.comparisons;
        this.swapsDisplay.textContent = this.visualizer.swaps;
        this.stepsDisplay.textContent = this.visualizer.steps;
    }

    updateStatus(status, operation = '') {
        this.sortStatus.textContent = status;
        this.currentOp.textContent = operation;
    }
}
