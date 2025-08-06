let data = [];

// Function to parse CSV file
function parseCSV(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = function(event) {
            const csvData = event.target.result;
            const rows = csvData.split('\n');
            const headers = rows[0].split(',');
            const parsedData = rows.slice(1).map(row => {
                const values = row.split(',');
                const obj = {};
                headers.forEach((header, index) => {
                    obj[header.trim()] = values[index].trim();
                });
                return obj;
            });
            resolve(parsedData);
        };
        reader.onerror = function() {
            reject(new Error('Error reading file'));
        };
        reader.readAsText(file);
    });
}

// Function to upload CSV file
async function uploadCSV() {
    const fileInput = document.getElementById('csvFileInput');
    const file = fileInput.files[0];
    if (file) {
        try {
            data = await parseCSV(file);
            updateCharts();
        } catch (error) {
            console.error('Error uploading CSV:', error);
        }
    } else {
        alert('Please select a CSV file to upload.');
    }
}

// Function to group data by category and sum total price
function groupByCategory(data) {
    const groupedData = {};
    data.forEach(item => {
        if (!groupedData[item.Category]) {
            groupedData[item.Category] = 0;
        }
        groupedData[item.Category] += parseFloat(item.TotalPrice);
    });
    return groupedData;
}

// Function to group data by region and sum total price
function groupByRegion(data) {
    const groupedData = {};
    data.forEach(item => {
        if (!groupedData[item.Region]) {
            groupedData[item.Region] = 0;
        }
        groupedData[item.Region] += parseFloat(item.TotalPrice);
    });
    return groupedData;
}

// Function to create bar chart
function createBarChart() {
    const groupedData = groupByCategory(data);
    const labels = Object.keys(groupedData);
    const values = Object.values(groupedData);

    const ctx = document.getElementById('barChart').getContext('2d');
    if (window.barChart) {
        window.barChart.destroy();
    }
    window.barChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Total Sales by Category',
                data: values,
                backgroundColor: 'rgba(75, 192, 192, 0.2)',
                borderColor: 'rgba(75, 192, 192, 1)',
                borderWidth: 1
            }]
        },
        options: {
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

// Function to create line chart
function createLineChart() {
    const groupedData = {};
    data.forEach(item => {
        const date = new Date(item.TransactionDate).toLocaleDateString('en-US');
        if (!groupedData[date]) {
            groupedData[date] = 0;
        }
        groupedData[date] += parseFloat(item.TotalPrice);
    });
    const labels = Object.keys(groupedData);
    const values = Object.values(groupedData);

    const ctx = document.getElementById('lineChart').getContext('2d');
    if (window.lineChart) {
        window.lineChart.destroy();
    }
    window.lineChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Sales Trend Over Time',
                data: values,
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 1,
                fill: false
            }]
        },
        options: {
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

// Function to create pie chart
function createPieChart() {
    const groupedData = groupByRegion(data);
    const labels = Object.keys(groupedData);
    const values = Object.values(groupedData);

    const ctx = document.getElementById('pieChart').getContext('2d');
    if (window.pieChart) {
        window.pieChart.destroy();
    }
    window.pieChart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: labels,
            datasets: [{
                data: values,
                backgroundColor: [
                    'rgba(255, 99, 132, 0.2)',
                    'rgba(54, 162, 235, 0.2)',
                    'rgba(255, 206, 86, 0.2)',
                    'rgba(75, 192, 192, 0.2)',
                    'rgba(153, 102, 255, 0.2)',
                    'rgba(255, 159, 64, 0.2)'
                ],
                borderColor: [
                    'rgba(255, 99, 132, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(255, 206, 86, 1)',
                    'rgba(75, 192, 192, 1)',
                    'rgba(153, 102, 255, 1)',
                    'rgba(255, 159, 64, 1)'
                ],
                borderWidth: 1
            }]
        }
    });
}

// Function to create scatter plot
function createScatterChart() {
    const scatterData = data.map(item => ({
        x: parseFloat(item.Quantity),
        y: parseFloat(item.TotalPrice)
    }));

    const ctx = document.getElementById('scatterChart').getContext('2d');
    if (window.scatterChart) {
        window.scatterChart.destroy();
    }
    window.scatterChart = new Chart(ctx, {
        type: 'scatter',
        data: {
            datasets: [{
                label: 'Quantity vs. TotalPrice',
                data: scatterData,
                backgroundColor: 'rgba(75, 192, 192, 0.2)',
                borderColor: 'rgba(75, 192, 192, 1)',
                borderWidth: 1
            }]
        },
        options: {
            scales: {
                x: {
                    beginAtZero: true
                },
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

// Function to create stacked bar chart
function createStackedBarChart() {
    const groupedData = {};
    data.forEach(item => {
        if (!groupedData[item.Category]) {
            groupedData[item.Category] = { Central: 0, East: 0, North: 0, South: 0, West: 0 };
        }
        groupedData[item.Category][item.Region] += parseFloat(item.TotalPrice);
    });
    const labels = Object.keys(groupedData);
    const datasets = [
        { label: 'Central', data: labels.map(label => groupedData[label].Central), backgroundColor: 'rgba(255, 99, 132, 0.2)', borderColor: 'rgba(255, 99, 132, 1)', borderWidth: 1 },
        { label: 'East', data: labels.map(label => groupedData[label].East), backgroundColor: 'rgba(54, 162, 235, 0.2)', borderColor: 'rgba(54, 162, 235, 1)', borderWidth: 1 },
        { label: 'North', data: labels.map(label => groupedData[label].North), backgroundColor: 'rgba(255, 206, 86, 0.2)', borderColor: 'rgba(255, 206, 86, 1)', borderWidth: 1 },
        { label: 'South', data: labels.map(label => groupedData[label].South), backgroundColor: 'rgba(75, 192, 192, 0.2)', borderColor: 'rgba(75, 192, 192, 1)', borderWidth: 1 },
        { label: 'West', data: labels.map(label => groupedData[label].West), backgroundColor: 'rgba(153, 102, 255, 0.2)', borderColor: 'rgba(153, 102, 255, 1)', borderWidth: 1 }
    ];

    const ctx = document.getElementById('stackedBarChart').getContext('2d');
    if (window.stackedBarChart) {
        window.stackedBarChart.destroy();
    }
    window.stackedBarChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: datasets
        },
        options: {
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

// Function to create heatmap
function createHeatmapChart() {
    const groupedData = {};
    data.forEach(item => {
        const date = new Date(item.TransactionDate).toLocaleDateString('en-US');
        if (!groupedData[item.Category]) {
            groupedData[item.Category] = {};
        }
        if (!groupedData[item.Category][date]) {
            groupedData[item.Category][date] = 0;
        }
        groupedData[item.Category][date] += parseFloat(item.TotalPrice);
    });
    const labels = Object.keys(groupedData);
    const datasets = labels.map(label => ({
        label: label,
        data: Object.keys(groupedData[label]).map(date => ({ x: date, y: groupedData[label][date] }))
    }));

    const ctx = document.getElementById('heatmapChart').getContext('2d');
    if (window.heatmapChart) {
        window.heatmapChart.destroy();
    }
    window.heatmapChart = new Chart(ctx, {
        type: 'scatter',
        data: {
            datasets: datasets
        },
        options: {
            scales: {
                x: {
                    type: 'time',
                    time: {
                        unit: 'day'
                    }
                },
                y: {
                    beginAtZero: true
                }
            },
            plugins: {
                tooltip: {
                    callbacks: {
                        label: function(tooltipItem) {
                            return tooltipItem.raw.y;
                        }
                    }
                }
            }
        }
    });
}

// Function to update all charts
function updateCharts() {
    createBarChart();
    createLineChart();
    createPieChart();
    createScatterChart();
    createStackedBarChart();
    createHeatmapChart();
}

// Initialize charts with sample data
document.addEventListener('DOMContentLoaded', () => {
    // Add sample data here if needed
    updateCharts();
});
