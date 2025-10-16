/**
 * Simple Chart.js implementation for NAD+ levels visualization
 * This is a lightweight custom chart library for the NAD+ demonstration
 */

class SimpleChart {
    constructor(canvas, config) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.config = config;
        this.animationProgress = 0;
        this.animationDuration = 2000; // 2 seconds
        this.animationStartTime = null;
        
        this.resize();
        window.addEventListener('resize', () => this.resize());
    }
    
    resize() {
        const rect = this.canvas.getBoundingClientRect();
        this.canvas.width = rect.width * window.devicePixelRatio;
        this.canvas.height = rect.height * window.devicePixelRatio;
        this.ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
        this.width = rect.width;
        this.height = rect.height;
    }
    
    draw() {
        this.ctx.clearRect(0, 0, this.width, this.height);
        
        const padding = 60;
        const chartWidth = this.width - padding * 2;
        const chartHeight = this.height - padding * 2;
        
        // Draw grid
        this.drawGrid(padding, chartWidth, chartHeight);
        
        // Draw axes
        this.drawAxes(padding, chartWidth, chartHeight);
        
        // Draw data
        this.config.datasets.forEach((dataset, index) => {
            this.drawLine(dataset, padding, chartWidth, chartHeight, index);
        });
        
        // Draw labels
        this.drawLabels(padding, chartWidth, chartHeight);
    }
    
    drawGrid(padding, chartWidth, chartHeight) {
        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
        this.ctx.lineWidth = 1;
        
        // Horizontal grid lines
        for (let i = 0; i <= 5; i++) {
            const y = padding + (chartHeight / 5) * i;
            this.ctx.beginPath();
            this.ctx.moveTo(padding, y);
            this.ctx.lineTo(padding + chartWidth, y);
            this.ctx.stroke();
        }
        
        // Vertical grid lines
        const dataPoints = this.config.labels.length;
        for (let i = 0; i <= dataPoints - 1; i++) {
            const x = padding + (chartWidth / (dataPoints - 1)) * i;
            this.ctx.beginPath();
            this.ctx.moveTo(x, padding);
            this.ctx.lineTo(x, padding + chartHeight);
            this.ctx.stroke();
        }
    }
    
    drawAxes(padding, chartWidth, chartHeight) {
        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
        this.ctx.lineWidth = 2;
        
        // Y-axis
        this.ctx.beginPath();
        this.ctx.moveTo(padding, padding);
        this.ctx.lineTo(padding, padding + chartHeight);
        this.ctx.stroke();
        
        // X-axis
        this.ctx.beginPath();
        this.ctx.moveTo(padding, padding + chartHeight);
        this.ctx.lineTo(padding + chartWidth, padding + chartHeight);
        this.ctx.stroke();
    }
    
    drawLine(dataset, padding, chartWidth, chartHeight, datasetIndex) {
        const dataPoints = dataset.data.length;
        const maxValue = 100;
        
        this.ctx.strokeStyle = dataset.borderColor;
        this.ctx.fillStyle = dataset.backgroundColor || dataset.borderColor;
        this.ctx.lineWidth = 3;
        this.ctx.lineCap = 'round';
        this.ctx.lineJoin = 'round';
        
        // Create gradient fill
        const gradient = this.ctx.createLinearGradient(0, padding, 0, padding + chartHeight);
        gradient.addColorStop(0, dataset.borderColor.replace(')', ', 0.3)').replace('rgb', 'rgba'));
        gradient.addColorStop(1, dataset.borderColor.replace(')', ', 0.0)').replace('rgb', 'rgba'));
        
        this.ctx.beginPath();
        
        // Draw line with animation
        for (let i = 0; i < dataPoints; i++) {
            const x = padding + (chartWidth / (dataPoints - 1)) * i;
            const value = dataset.data[i] * this.animationProgress;
            const y = padding + chartHeight - (value / maxValue) * chartHeight;
            
            if (i === 0) {
                this.ctx.moveTo(x, y);
            } else {
                this.ctx.lineTo(x, y);
            }
        }
        
        this.ctx.stroke();
        
        // Fill area under line
        if (dataset.fill) {
            this.ctx.lineTo(padding + chartWidth, padding + chartHeight);
            this.ctx.lineTo(padding, padding + chartHeight);
            this.ctx.closePath();
            this.ctx.fillStyle = gradient;
            this.ctx.fill();
        }
        
        // Draw points
        for (let i = 0; i < dataPoints; i++) {
            const x = padding + (chartWidth / (dataPoints - 1)) * i;
            const value = dataset.data[i] * this.animationProgress;
            const y = padding + chartHeight - (value / maxValue) * chartHeight;
            
            this.ctx.beginPath();
            this.ctx.arc(x, y, 5, 0, Math.PI * 2);
            this.ctx.fillStyle = dataset.borderColor;
            this.ctx.fill();
            this.ctx.strokeStyle = '#fff';
            this.ctx.lineWidth = 2;
            this.ctx.stroke();
        }
    }
    
    drawLabels(padding, chartWidth, chartHeight) {
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
        this.ctx.font = '14px Segoe UI';
        this.ctx.textAlign = 'center';
        
        // X-axis labels
        this.config.labels.forEach((label, index) => {
            const x = padding + (chartWidth / (this.config.labels.length - 1)) * index;
            const y = padding + chartHeight + 30;
            this.ctx.fillText(label, x, y);
        });
        
        // Y-axis labels
        this.ctx.textAlign = 'right';
        for (let i = 0; i <= 5; i++) {
            const value = 100 - (100 / 5) * i;
            const y = padding + (chartHeight / 5) * i + 5;
            this.ctx.fillText(value + '%', padding - 15, y);
        }
        
        // Y-axis title
        this.ctx.save();
        this.ctx.translate(20, padding + chartHeight / 2);
        this.ctx.rotate(-Math.PI / 2);
        this.ctx.textAlign = 'center';
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        this.ctx.font = 'bold 14px Segoe UI';
        this.ctx.fillText('NAD+ Level', 0, 0);
        this.ctx.restore();
    }
    
    animate(timestamp) {
        if (!this.animationStartTime) {
            this.animationStartTime = timestamp;
        }
        
        const elapsed = timestamp - this.animationStartTime;
        this.animationProgress = Math.min(elapsed / this.animationDuration, 1);
        
        // Easing function (ease-out-cubic)
        this.animationProgress = 1 - Math.pow(1 - this.animationProgress, 3);
        
        this.draw();
        
        if (this.animationProgress < 1) {
            requestAnimationFrame((t) => this.animate(t));
        }
    }
    
    update(newConfig) {
        this.config = newConfig;
        this.animationProgress = 0;
        this.animationStartTime = null;
        requestAnimationFrame((t) => this.animate(t));
    }
    
    init() {
        requestAnimationFrame((t) => this.animate(t));
    }
}

// Export for use in main.js
window.SimpleChart = SimpleChart;

// Chart data configurations
window.chartConfigs = {
    before: {
        labels: ['Age 20', 'Age 30', 'Age 40', 'Age 50', 'Age 60', 'Age 70'],
        datasets: [
            {
                label: 'NAD+ Levels (Natural Decline)',
                data: [100, 85, 70, 50, 35, 25],
                borderColor: '#94a3b8',
                backgroundColor: 'rgba(148, 163, 184, 0.15)',
                fill: true
            }
        ]
    },
    after: {
        labels: ['Age 20', 'Age 30', 'Age 40', 'Age 50', 'Age 60', 'Age 70'],
        datasets: [
            {
                label: 'NAD+ Levels (Natural Decline)',
                data: [100, 85, 70, 50, 35, 25],
                borderColor: '#94a3b8',
                backgroundColor: 'rgba(148, 163, 184, 0.15)',
                fill: true
            },
            {
                label: 'NAD+ Levels (With ChronoNAD+)',
                data: [100, 90, 85, 82, 78, 75],
                borderColor: '#60a5fa',
                backgroundColor: 'rgba(96, 165, 250, 0.15)',
                fill: true
            }
        ]
    }
};
