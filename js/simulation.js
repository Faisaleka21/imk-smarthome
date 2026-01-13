// ============================================
// SIMULATION - Voltage Chart & Data
// ============================================

// Simulasi data tegangan
let voltageData = [];
let voltageInterval = null;

// Generate random voltage data (220V ± 10%)
function generateVoltageData() {
    const baseVoltage = 220;
    const variation = Math.random() * 20 - 10; // -10 to +10
    const voltage = baseVoltage + variation;
    return Math.round(voltage * 10) / 10;
}

// Initialize voltage chart
function initVoltageChart() {
    const canvas = document.getElementById('voltageChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const container = canvas.parentElement;
    
    // Set canvas size
    canvas.width = container.clientWidth - 40;
    canvas.height = 200;
    
    // Initialize data
    voltageData = [];
    for (let i = 0; i < 50; i++) {
        voltageData.push({
            time: i,
            voltage: generateVoltageData()
        });
    }
    
    // Draw chart
    drawVoltageChart(ctx, canvas);
    
    // Update chart setiap 2 detik
    voltageInterval = setInterval(() => {
        // Remove first data point
        voltageData.shift();
        
        // Add new data point
        voltageData.push({
            time: voltageData.length > 0 ? voltageData[voltageData.length - 1].time + 1 : 0,
            voltage: generateVoltageData()
        });
        
        // Redraw
        drawVoltageChart(ctx, canvas);
    }, 2000);
}

// Draw voltage chart
function drawVoltageChart(ctx, canvas) {
    const width = canvas.width;
    const height = canvas.height;
    const padding = 40;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;
    
    // Clear canvas
    ctx.clearRect(0, 0, width, height);
    
    if (voltageData.length === 0) return;
    
    // Find min and max voltage
    const voltages = voltageData.map(d => d.voltage);
    const minVoltage = Math.min(...voltages);
    const maxVoltage = Math.max(...voltages);
    const range = maxVoltage - minVoltage || 1;
    
    // Draw grid
    ctx.strokeStyle = 'rgba(0, 212, 255, 0.1)';
    ctx.lineWidth = 1;
    
    // Horizontal grid lines
    for (let i = 0; i <= 5; i++) {
        const y = padding + (chartHeight / 5) * i;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();
    }
    
    // Vertical grid lines
    for (let i = 0; i <= 5; i++) {
        const x = padding + (chartWidth / 5) * i;
        ctx.beginPath();
        ctx.moveTo(x, padding);
        ctx.lineTo(x, height - padding);
        ctx.stroke();
    }
    
    // Draw voltage line
    ctx.strokeStyle = '#00d4ff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    
    voltageData.forEach((point, index) => {
        const x = padding + (chartWidth / (voltageData.length - 1)) * index;
        const y = padding + chartHeight - ((point.voltage - minVoltage) / range) * chartHeight;
        
        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });
    
    ctx.stroke();
    
    // Draw points
    ctx.fillStyle = '#00d4ff';
    voltageData.forEach((point, index) => {
        const x = padding + (chartWidth / (voltageData.length - 1)) * index;
        const y = padding + chartHeight - ((point.voltage - minVoltage) / range) * chartHeight;
        
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fill();
    });
    
    // Draw labels
    ctx.fillStyle = '#b0b8c4';
    ctx.font = '12px sans-serif';
    ctx.textAlign = 'center';
    
    // Y-axis labels
    for (let i = 0; i <= 5; i++) {
        const value = minVoltage + (range / 5) * (5 - i);
        const y = padding + (chartHeight / 5) * i;
        ctx.fillText(value.toFixed(1) + 'V', padding - 10, y + 4);
    }
    
    // X-axis label
    ctx.textAlign = 'center';
    ctx.fillText('Waktu', width / 2, height - 10);
}

// Get current voltage
function getCurrentVoltage() {
    if (voltageData.length > 0) {
        return voltageData[voltageData.length - 1].voltage;
    }
    return generateVoltageData();
}

// Get voltage status
function getVoltageStatus(voltage) {
    if (voltage >= 210 && voltage <= 230) {
        return { status: 'normal', label: 'Normal', class: 'badge-normal' };
    } else if (voltage > 230) {
        return { status: 'high', label: 'Tinggi', class: 'badge-high' };
    } else {
        return { status: 'low', label: 'Rendah', class: 'badge-low' };
    }
}

// Generate schedule data
function generateScheduleData() {
    const schedule = [];
    const now = new Date();
    
    for (let i = 0; i < 20; i++) {
        const date = new Date(now);
        date.setHours(date.getHours() - (19 - i));
        
        const voltage = generateVoltageData();
        const status = getVoltageStatus(voltage);
        
        schedule.push({
            waktu: date.toLocaleString('id-ID', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            }),
            tegangan: voltage,
            status: status
        });
    }
    
    return schedule;
}

// Generate energy report data
function generateEnergyReport(period = 'daily') {
    const data = [];
    const now = new Date();
    
    let labels = [];
    let values = [];
    
    if (period === 'daily') {
        // 24 jam terakhir
        for (let i = 23; i >= 0; i--) {
            const date = new Date(now);
            date.setHours(date.getHours() - i);
            labels.push(date.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }));
            values.push(Math.round((Math.random() * 5 + 2) * 100) / 100); // 2-7 kWh
        }
    } else if (period === 'weekly') {
        // 7 hari terakhir
        const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
        for (let i = 6; i >= 0; i--) {
            const date = new Date(now);
            date.setDate(date.getDate() - i);
            labels.push(days[date.getDay()]);
            values.push(Math.round((Math.random() * 30 + 15) * 100) / 100); // 15-45 kWh
        }
    } else if (period === 'monthly') {
        // 12 bulan terakhir
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
        for (let i = 11; i >= 0; i--) {
            const date = new Date(now);
            date.setMonth(date.getMonth() - i);
            labels.push(months[date.getMonth()]);
            values.push(Math.round((Math.random() * 500 + 300) * 100) / 100); // 300-800 kWh
        }
    }
    
    return { labels, values };
}

// Cleanup on page unload
window.addEventListener('beforeunload', function() {
    if (voltageInterval) {
        clearInterval(voltageInterval);
    }
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Resize canvas on window resize
    window.addEventListener('resize', function() {
        const canvas = document.getElementById('voltageChart');
        if (canvas) {
            const container = canvas.parentElement;
            canvas.width = container.clientWidth - 40;
            drawVoltageChart(canvas.getContext('2d'), canvas);
        }
    });
});


