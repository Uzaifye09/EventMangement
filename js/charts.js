// Document Ready
document.addEventListener('DOMContentLoaded', function() {
    // User Dashboard Pie Chart
    const pieCtx = document.getElementById('myPieChart');
    if (pieCtx) {
        new Chart(pieCtx, {
            type: 'pie',
            data: {
                labels: ['Technology', 'Business', 'Design', 'Health'],
                datasets: [{
                    data: [35, 25, 20, 20],
                    backgroundColor: [
                        '#6366f1',
                        '#10b981',
                        '#3b82f6',
                        '#f59e0b'
                    ],
                    hoverBackgroundColor: [
                        '#4f46e5',
                        '#059669',
                        '#2563eb',
                        '#d97706'
                    ],
                    hoverBorderColor: "rgba(234, 236, 244, 1)",
                }],
            },
            options: {
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            usePointStyle: true
                        }
                    }
                }
            }
        });
    }
    
    // User Dashboard Bar Chart
    const barCtx = document.getElementById('myBarChart');
    if (barCtx) {
        new Chart(barCtx, {
            type: 'bar',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                datasets: [{
                    label: 'Events Attended',
                    backgroundColor: '#6366f1',
                    borderColor: '#6366f1',
                    data: [5, 7, 3, 8, 6, 9, 7, 8, 6, 7, 5, 4],
                }],
            },
            options: {
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: "rgba(234, 236, 244, 0.05)",
                            zeroLineColor: "rgba(234, 236, 244, 0.05)",
                            drawBorder: false,
                        },
                        ticks: {
                            maxTicksLimit: 10,
                            padding: 10,
                            callback: function(value) {
                                return value;
                            }
                        }
                    },
                    x: {
                        grid: {
                            display: false,
                            drawBorder: false
                        },
                        ticks: {
                            padding: 10
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });
    }
    
    // Admin Dashboard Pie Chart
    const adminPieCtx = document.getElementById('adminPieChart');
    if (adminPieCtx) {
        new Chart(adminPieCtx, {
            type: 'pie',
            data: {
                labels: ['Technology', 'Business', 'Design', 'Health'],
                datasets: [{
                    data: [40, 30, 20, 10],
                    backgroundColor: [
                        '#6366f1',
                        '#10b981',
                        '#3b82f6',
                        '#f59e0b'
                    ],
                    hoverBackgroundColor: [
                        '#4f46e5',
                        '#059669',
                        '#2563eb',
                        '#d97706'
                    ],
                    hoverBorderColor: "rgba(234, 236, 244, 1)",
                }],
            },
            options: {
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            usePointStyle: true
                        }
                    }
                }
            }
        });
    }
    
    // Admin Dashboard Line Chart
    const lineCtx = document.getElementById('adminLineChart');
    if (lineCtx) {
        new Chart(lineCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                datasets: [{
                    label: 'Revenue',
                    lineTension: 0.3,
                    backgroundColor: "rgba(78, 115, 223, 0.05)",
                    borderColor: "#6366f1",
                    pointRadius: 3,
                    pointBackgroundColor: "#6366f1",
                    pointBorderColor: "#fff",
                    pointHoverRadius: 3,
                    pointHoverBackgroundColor: "#4f46e5",
                    pointHoverBorderColor: "#fff",
                    pointHitRadius: 10,
                    pointBorderWidth: 2,
                    data: [15000, 18000, 22000, 19000, 25000, 30000, 28000, 35000, 32000, 40000, 38000, 45000],
                }],
            },
            options: {
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: "rgba(234, 236, 244, 0.05)",
                            zeroLineColor: "rgba(234, 236, 244, 0.05)",
                            drawBorder: false,
                        },
                        ticks: {
                            maxTicksLimit: 10,
                            padding: 10,
                            callback: function(value) {
                                return '$' + value.toLocaleString();
                            }
                        }
                    },
                    x: {
                        grid: {
                            display: false,
                            drawBorder: false
                        },
                        ticks: {
                            padding: 10
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });
    }
});