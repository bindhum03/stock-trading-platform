// Stock Data Configuration
const stocks = {
    gold: {
        name: "Gold (XAU/USD)",
        symbol: "XAU",
        price: 1832.45,
        change: 12.40,
        changePercent: 0.68,
        type: "Commodity",
        color: "#f59e0b",
        icon: "fas fa-gem",
        supply: 74,
        demand: 88,
        supplyLabel: "Tightening",
        demandLabel: "Increasing",
        desc: "Central bank purchases and ETF inflows driving demand while mine production lags.",
        news: [
            {source: "Bloomberg", time: "1 hour ago", content: "Fed signals slower rate hikes, boosting gold prices."},
            {source: "Reuters", time: "3 hours ago", content: "Central bank gold purchases hit record highs in Q3."},
            {source: "WSJ", time: "5 hours ago", content: "Gold mine production declines in key regions."}
        ],
        indicators: [
            {title: "Daily Performance", sub: "Up 0.68% today", value: "+0.68%", icon: "fas fa-chart-line"},
            {title: "Weekly Trend", sub: "Up 2.3% this week", value: "+2.3%", icon: "fas fa-trend-up"},
            {title: "Volatility Index", sub: "Medium risk level", value: "Medium", icon: "fas fa-shield-alt"},
            {title: "Market Sentiment", sub: "62% Bullish", value: "Bullish", icon: "fas fa-balance-scale"}
        ]
    },
    apple: {
        name: "Apple Inc. (AAPL)",
        symbol: "AAPL",
        price: 174.79,
        change: 4.00,
        changePercent: 2.34,
        type: "Technology",
        color: "#3b82f6",
        icon: "fab fa-apple",
        supply: 65,
        demand: 82,
        supplyLabel: "Limited",
        demandLabel: "Strong",
        desc: "Strong iPhone demand but supply chain constraints affecting production.",
        news: [
            {source: "CNBC", time: "2 hours ago", content: "Apple reports record iPhone sales despite supply issues."},
            {source: "Bloomberg", time: "4 hours ago", content: "New iPhone models driving 15% revenue growth."},
            {source: "WSJ", time: "6 hours ago", content: "Foxconn production delays affecting iPhone shipments."}
        ],
        indicators: [
            {title: "Daily Performance", sub: "Up 2.34% today", value: "+2.34%", icon: "fas fa-chart-line"},
            {title: "Weekly Trend", sub: "Up 4.2% this week", value: "+4.2%", icon: "fas fa-trend-up"},
            {title: "Volatility Index", sub: "High risk level", value: "High", icon: "fas fa-shield-alt"},
            {title: "Market Sentiment", sub: "78% Bullish", value: "Bullish", icon: "fas fa-balance-scale"}
        ]
    },
    microsoft: {
        name: "Microsoft Corp. (MSFT)",
        symbol: "MSFT",
        price: 329.82,
        change: 3.91,
        changePercent: 1.20,
        type: "Technology",
        color: "#0ea5e9",
        icon: "fab fa-microsoft",
        supply: 82,
        demand: 88,
        supplyLabel: "Adequate",
        demandLabel: "Growing",
        desc: "Cloud services and AI integration driving strong revenue growth.",
        news: [
            {source: "Reuters", time: "1 hour ago", content: "Microsoft Azure growth exceeds expectations at 29%."},
            {source: "CNBC", time: "3 hours ago", content: "AI integration boosting Office 365 subscriptions."},
            {source: "Bloomberg", time: "5 hours ago", content: "Microsoft announces new AI-powered features for Windows."}
        ],
        indicators: [
            {title: "Daily Performance", sub: "Up 1.20% today", value: "+1.20%", icon: "fas fa-chart-line"},
            {title: "Weekly Trend", sub: "Up 3.1% this week", value: "+3.1%", icon: "fas fa-trend-up"},
            {title: "Volatility Index", sub: "Low risk level", value: "Low", icon: "fas fa-shield-alt"},
            {title: "Market Sentiment", sub: "85% Bullish", value: "Bullish", icon: "fas fa-balance-scale"}
        ]
    },
    google: {
        name: "Google (GOOGL)",
        symbol: "GOOGL",
        price: 102.45,
        change: -0.82,
        changePercent: -0.80,
        type: "Technology",
        color: "#ef4444",
        icon: "fab fa-google",
        supply: 78,
        demand: 75,
        supplyLabel: "Stable",
        demandLabel: "Moderate",
        desc: "Advertising revenue stable but facing regulatory challenges.",
        news: [
            {source: "WSJ", time: "2 hours ago", content: "Google advertising revenue shows modest growth."},
            {source: "Reuters", time: "4 hours ago", content: "Regulatory concerns impacting investor sentiment."},
            {source: "Bloomberg", time: "6 hours ago", content: "Cloud division continues strong growth trajectory."}
        ],
        indicators: [
            {title: "Daily Performance", sub: "Down 0.80% today", value: "-0.80%", icon: "fas fa-chart-line"},
            {title: "Weekly Trend", sub: "Down 1.2% this week", value: "-1.2%", icon: "fas fa-trend-down"},
            {title: "Volatility Index", sub: "Medium risk level", value: "Medium", icon: "fas fa-shield-alt"},
            {title: "Market Sentiment", sub: "45% Bullish", value: "Neutral", icon: "fas fa-balance-scale"}
        ]
    },
    amazon: {
        name: "Amazon.com Inc. (AMZN)",
        symbol: "AMZN",
        price: 142.35,
        change: 0.71,
        changePercent: 0.50,
        type: "E-commerce",
        color: "#10b981",
        icon: "fab fa-amazon",
        supply: 72,
        demand: 85,
        supplyLabel: "Adequate",
        demandLabel: "Strong",
        desc: "Holiday season driving e-commerce growth with Prime membership increasing.",
        news: [
            {source: "CNBC", time: "1 hour ago", content: "Amazon Prime Day sets new sales records."},
            {source: "Bloomberg", time: "3 hours ago", content: "AWS cloud services continue double-digit growth."},
            {source: "Reuters", time: "5 hours ago", content: "Logistics improvements reducing delivery times."}
        ],
        indicators: [
            {title: "Daily Performance", sub: "Up 0.50% today", value: "+0.50%", icon: "fas fa-chart-line"},
            {title: "Weekly Trend", sub: "Up 2.8% this week", value: "+2.8%", icon: "fas fa-trend-up"},
            {title: "Volatility Index", sub: "Medium risk level", value: "Medium", icon: "fas fa-shield-alt"},
            {title: "Market Sentiment", sub: "70% Bullish", value: "Bullish", icon: "fas fa-balance-scale"}
        ]
    },
    silver: {
        name: "Silver (XAG/USD)",
        symbol: "XAG",
        price: 21.48,
        change: 0.38,
        changePercent: 1.80,
        type: "Commodity",
        color: "#94a3b8",
        icon: "fas fa-coins",
        supply: 68,
        demand: 72,
        supplyLabel: "Stable",
        demandLabel: "Growing",
        desc: "Industrial demand increasing while mine production remains steady.",
        news: [
            {source: "Bloomberg", time: "2 hours ago", content: "Silver industrial demand up 8% this quarter."},
            {source: "Reuters", time: "4 hours ago", content: "Solar panel manufacturing driving silver demand."},
            {source: "WSJ", time: "6 hours ago", content: "Silver ETF holdings reach 6-month high."}
        ],
        indicators: [
            {title: "Daily Performance", sub: "Up 1.80% today", value: "+1.80%", icon: "fas fa-chart-line"},
            {title: "Weekly Trend", sub: "Up 3.5% this week", value: "+3.5%", icon: "fas fa-trend-up"},
            {title: "Volatility Index", sub: "High risk level", value: "High", icon: "fas fa-shield-alt"},
            {title: "Market Sentiment", sub: "58% Bullish", value: "Bullish", icon: "fas fa-balance-scale"}
        ]
    },
    tesla: {
        name: "Tesla Inc. (TSLA)",
        symbol: "TSLA",
        price: 192.58,
        change: -2.34,
        changePercent: -1.20,
        type: "Automotive",
        color: "#22c55e",
        icon: "fas fa-bolt",
        supply: 85,
        demand: 78,
        supplyLabel: "High",
        demandLabel: "Moderate",
        desc: "Production ramping up but demand concerns in key markets.",
        news: [
            {source: "CNBC", time: "1 hour ago", content: "Tesla announces new vehicle price reductions."},
            {source: "Bloomberg", time: "3 hours ago", content: "Berlin Gigafactory production reaches capacity."},
            {source: "Reuters", time: "5 hours ago", content: "Competition increasing in electric vehicle market."}
        ],
        indicators: [
            {title: "Daily Performance", sub: "Down 1.20% today", value: "-1.20%", icon: "fas fa-chart-line"},
            {title: "Weekly Trend", sub: "Down 4.2% this week", value: "-4.2%", icon: "fas fa-trend-down"},
            {title: "Volatility Index", sub: "Very High risk", value: "Very High", icon: "fas fa-shield-alt"},
            {title: "Market Sentiment", sub: "40% Bullish", value: "Bearish", icon: "fas fa-balance-scale"}
        ]
    }
};

// Global variables
let currentStock = 'gold';
let priceChart = null;

// Utility functions
function generateRandomPrices(min, max, count) {
    const prices = [];
    let current = (min + max) / 2;
    for (let i = 0; i < count; i++) {
        current += (Math.random() - 0.5) * 10;
        current = Math.max(min, Math.min(max, current));
        prices.push(parseFloat(current.toFixed(2)));
    }
    return prices;
}

function adjustColor(color, amount) {
    return color;
}