const rainfallTrend = document.getElementById('rainfallChart');
const slopeChart = document.getElementById('slopeChart');
const seismicChart = document.getElementById('seismicChart');

Chart.defaults.borderColor = '#36A2EB';
Chart.defaults.color = '#11111B';



const chartBarStyling = {
	plugins: {
		legend: {
			display: false
		},

		tooltip: {
			enabled: false
		}
	},
	borderColor: '#000000',
	backgroundColor: '#89B4FA',
	hoverBackgroundColor: '#000000',

	borderWidth: 1,
	borderRadius: 20,
	borderSkipped: 'false',

	barThickness: '15',

	font: { size: '24'},
	scales: {
	y: {
		display: true,
		beginAtZero: true,
		ticks: { font: {size: 16}}
	   },
	x: {
		display: false,
	   }
	},
};

// Bar Styling
new Chart(rainfallTrend, {
	type: 'line',
	data: {
		labels: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
		datasets: [{
			data: [12, 15, 3, 5, 2, 3, 8, 6, 6, 2, 3, 8,],
		}]
	},
	options: chartBarStyling
});
new Chart(slopeChart, {
	type: 'line',
	data: {
		labels: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
		datasets: [{
			data: [2, 1, 2, 3, 8, 3, 16, 3, 5, 6, 6, 12,],
		}]
	},
	options: chartBarStyling
});

new Chart(seismicChart, {
	type: 'bar',
	data: {
		labels: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
		datasets: [{
			data: [2, 1, 2, 3, 8, 3, 16, 3, 5, 6, 6, 12,],
		}]
	},
	options: chartBarStyling
});
