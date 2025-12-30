// Chart Functions
function initializeChart() {
    const ctx = document.getElementById('priceChart').getContext('2d');
    priceChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM'],
            datasets: [{
                label: 'Price',
                data: generateRandomPrices(1820, 1840, 10),
                borderColor: stocks[currentStock].color,
                backgroundColor: `${stocks[currentStock].color}20`,
                borderWidth: 2,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: stocks[currentStock].color,
                pointRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `Price: $${context.parsed.y.toFixed(2)}`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: '#94a3b8',
                        callback: function(value) {
                            return '$' + value;
                        }
                    }
                },
                x: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: '#94a3b8'
                    }
                }
            }
        }
    });
}

function updateChart() {
    if (!priceChart) return;
    
    const stock = stocks[currentStock];
    priceChart.data.datasets[0].borderColor = stock.color;
    priceChart.data.datasets[0].backgroundColor = `${stock.color}20`;
    priceChart.data.datasets[0].pointBackgroundColor = stock.color;
    priceChart.data.datasets[0].data = generateRandomPrices(stock.price - 20, stock.price + 20, 10);
    priceChart.update();
}

function updateStockPrices() {
    // Update all stock prices with random fluctuations
    Object.keys(stocks).forEach(stockId => {
        const stock = stocks[stockId];
        const fluctuation = (Math.random() - 0.5) * 4;
        stock.price += fluctuation;
        stock.change += fluctuation;
        stock.changePercent = (stock.change / (stock.price - stock.change)) * 100;
        
        // If this is the current stock, update the display
        if (stockId === currentStock) {
            document.getElementById('stockPrice').textContent = `$${stock.price.toFixed(2)}`;
            
            const changeElement = document.getElementById('stockChange');
            if (stock.changePercent >= 0) {
                changeElement.textContent = `+${stock.changePercent.toFixed(2)}% (+$${Math.abs(stock.change).toFixed(2)})`;
                changeElement.className = 'price-change positive';
            } else {
                changeElement.textContent = `${stock.changePercent.toFixed(2)}% (-$${Math.abs(stock.change).toFixed(2)})`;
                changeElement.className = 'price-change negative';
            }
            
            // Update chart with new price point
            if (priceChart) {
                const chartData = priceChart.data.datasets[0].data;
                chartData.push(stock.price);
                chartData.shift();
                
                // Update time labels
                const now = new Date();
                const currentTime = now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
                priceChart.data.labels.push(currentTime);
                priceChart.data.labels.shift();
                
                priceChart.update();
            }
        }
    });
}