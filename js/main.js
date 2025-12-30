// Main Application Logic
function selectStock(stockId) {
    currentStock = stockId;
    const stock = stocks[stockId];
    
    // Update stock selection buttons
    document.querySelectorAll('.stock-btn').forEach(btn => {
        if (btn.getAttribute('data-stock') === stockId) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    // Update stock header
    document.getElementById('stockName').textContent = stock.name;
    document.getElementById('stockPrice').textContent = `$${stock.price.toFixed(2)}`;
    
    // Update price change
    const changeElement = document.getElementById('stockChange');
    if (stock.changePercent >= 0) {
        changeElement.textContent = `+${stock.changePercent.toFixed(2)}% (+$${Math.abs(stock.change).toFixed(2)})`;
        changeElement.className = 'price-change positive';
    } else {
        changeElement.textContent = `${stock.changePercent.toFixed(2)}% (-$${Math.abs(stock.change).toFixed(2)})`;
        changeElement.className = 'price-change negative';
    }
    
    // Update stock icon
    const stockIcon = document.getElementById('stockIcon');
    stockIcon.innerHTML = `<i class="${stock.icon}"></i>`;
    stockIcon.style.background = `linear-gradient(135deg, ${stock.color}, ${adjustColor(stock.color, -20)})`;
    
    // Update stock meta
    document.getElementById('stockMeta').innerHTML = `
        <span>${stock.type}</span>
        <span>USD</span>
        <span>${stock.symbol}</span>
    `;
    
    // Update overview
    document.getElementById('stockOverview').textContent = `Real-time market performance for ${stock.name}`;
    
    // Update supply/demand
    document.getElementById('supplyDemandTitle').textContent = `${stock.name} market balance`;
    document.getElementById('supplyValue').textContent = `${stock.supply}%`;
    document.getElementById('demandValue').textContent = `${stock.demand}%`;
    document.getElementById('supplyLabel').textContent = stock.supplyLabel;
    document.getElementById('demandLabel').textContent = stock.demandLabel;
    document.getElementById('supplyDemandDesc').textContent = stock.desc;
    
    // Update indicators
    stock.indicators.forEach((indicator, index) => {
        document.getElementById(`indicatorTitle${index + 1}`).textContent = indicator.title;
        document.getElementById(`indicatorSub${index + 1}`).textContent = indicator.sub;
        document.getElementById(`indicatorValue${index + 1}`).textContent = indicator.value;
        
        const iconElement = document.getElementById(`signalIcon${index + 1}`);
        iconElement.innerHTML = `<i class="${indicator.icon}"></i>`;
        
        // Set appropriate color based on value
        if (indicator.value.includes('+')) {
            iconElement.style.backgroundColor = '#d1fae5';
            iconElement.style.color = '#059669';
        } else if (indicator.value.includes('-')) {
            iconElement.style.backgroundColor = '#fee2e2';
            iconElement.style.color = '#dc2626';
        } else {
            iconElement.style.backgroundColor = '#fef3c7';
            iconElement.style.color = '#d97706';
        }
    });
    
    // Update news
    const newsList = document.getElementById('newsList');
    newsList.innerHTML = '';
    stock.news.forEach(newsItem => {
        const newsElement = document.createElement('div');
        newsElement.className = 'news-item';
        newsElement.innerHTML = `
            <div class="news-source">
                <span class="source-badge">${newsItem.source}</span>
                <span class="news-time">${newsItem.time}</span>
            </div>
            <div class="news-content">
                ${newsItem.content}
            </div>
        `;
        newsList.appendChild(newsElement);
    });
    
    // Update chart with new data
    updateChart();
}

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    // Initialize price chart
    initializeChart();
    
    // Stock selection buttons
    document.querySelectorAll('.stock-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const stockId = this.getAttribute('data-stock');
            selectStock(stockId);
        });
    });
    
    // Navigation between tabs
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all nav items
            document.querySelectorAll('.nav-item').forEach(nav => {
                nav.classList.remove('active');
            });
            
            // Add active class to clicked nav item
            this.classList.add('active');
            
            // Hide all tab content
            document.querySelectorAll('.tab-content').forEach(tab => {
                tab.classList.remove('active');
            });
            
            // Show selected tab content
            const tabId = this.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
        });
    });
    
    // Sub-tab navigation for signals
    document.querySelectorAll('[data-subtab]').forEach(tab => {
        tab.addEventListener('click', function() {
            const subtabId = this.getAttribute('data-subtab');
            
            // Remove active class from all sub-tabs
            document.querySelectorAll('[data-subtab]').forEach(t => {
                t.classList.remove('active');
            });
            
            // Add active class to clicked sub-tab
            this.classList.add('active');
            
            // Hide all sub-tab content
            document.querySelectorAll('#signals .tab-content').forEach(content => {
                content.classList.remove('active');
            });
            
            // Show selected sub-tab content
            document.getElementById(subtabId).classList.add('active');
        });
    });
    
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    
    searchInput.addEventListener('input', function() {
        const query = this.value.toLowerCase().trim();
        searchResults.innerHTML = '';
        
        if (query.length > 0) {
            searchResults.style.display = 'block';
            
            // Filter stocks based on search query
            Object.keys(stocks).forEach(stockId => {
                const stock = stocks[stockId];
                const stockName = stock.name.toLowerCase();
                const stockSymbol = stock.symbol.toLowerCase();
                
                if (stockName.includes(query) || stockSymbol.includes(query) || stockId.includes(query)) {
                    const resultItem = document.createElement('div');
                    resultItem.className = 'search-result-item';
                    resultItem.innerHTML = `
                        <div class="stock-btn-icon" style="background: ${stock.color}">
                            <i class="${stock.icon}"></i>
                        </div>
                        <div>
                            <div style="font-weight: 600;">${stock.name}</div>
                            <div style="font-size: 12px; color: #94a3b8;">${stock.type}</div>
                        </div>
                    `;
                    resultItem.addEventListener('click', function() {
                        selectStock(stockId);
                        searchInput.value = '';
                        searchResults.style.display = 'none';
                    });
                    searchResults.appendChild(resultItem);
                }
            });
            
            if (searchResults.children.length === 0) {
                const noResults = document.createElement('div');
                noResults.className = 'search-result-item';
                noResults.style.justifyContent = 'center';
                noResults.textContent = 'No stocks found';
                searchResults.appendChild(noResults);
            }
        } else {
            searchResults.style.display = 'none';
        }
    });
    
    // Close search results when clicking outside
    document.addEventListener('click', function(e) {
        if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
            searchResults.style.display = 'none';
        }
    });
    
    // Action buttons
    document.getElementById('buyBtn').addEventListener('click', function() {
        const stock = stocks[currentStock];
        alert(`Buy order placed for ${stock.name} at $${stock.price.toFixed(2)}`);
    });
    
    document.getElementById('sellBtn').addEventListener('click', function() {
        const stock = stocks[currentStock];
        alert(`Sell order placed for ${stock.name} at $${stock.price.toFixed(2)}`);
    });
    
    document.getElementById('holdBtn').addEventListener('click', function() {
        const stock = stocks[currentStock];
        alert(`Hold position maintained for ${stock.name}`);
    });
    
    // Alert management buttons
    document.getElementById('add-alert-btn').addEventListener('click', function() {
        alert('New alert creation dialog would open here.');
    });
    
    document.getElementById('clear-alerts').addEventListener('click', function() {
        if (confirm('Are you sure you want to clear all alerts?')) {
            document.getElementById('alertsList').innerHTML = '<div style="text-align: center; padding: 20px; color: #94a3b8;">No active alerts</div>';
        }
    });
    
    document.getElementById('refreshSignals').addEventListener('click', function() {
        alert('Signals refreshed successfully!');
    });
    
    // Toggle switch functionality
    document.querySelectorAll('.toggle-switch input').forEach(switchEl => {
        switchEl.addEventListener('change', function() {
            const status = this.checked ? 'enabled' : 'disabled';
            console.log(`Alert ${status}`);
        });
    });
    
    // Simulate real-time price updates
    setInterval(updateStockPrices, 3000);
});