<script lang="ts">
	import { onMount } from 'svelte';
	import StatsCard from '$lib/components/StatsCard.svelte';
	import { Car, Square, CheckCircle, TrendingUp, Banknote, Users } from 'lucide-svelte';
	import { Chart, registerables } from 'chart.js';

	Chart.register(...registerables);

	interface Stats {
		total: number;
		occupied: number;
		available: number;
		occupancyPercentage: number;
		todayVehicles: number;
		todayRevenue: number;
		recentActivity: any[];
		hourlyOccupancy: any[];
	}

	let stats: Stats | null = $state(null);
	let loading = $state(true);
	let chartCanvas = $state<HTMLCanvasElement>();
	let chart: Chart | null = null;

	async function fetchStats() {
		try {
			const response = await fetch('/api/stats');
			stats = await response.json();
			
			if (stats?.hourlyOccupancy && chartCanvas) {
				createChart();
			}
		} catch (error) {
			console.error('Error fetching stats:', error);
		} finally {
			loading = false;
		}
	}

	function createChart() {
		if (chart) {
			chart.destroy();
		}

		if (!stats?.hourlyOccupancy || !chartCanvas) return;

		const hours = Array.from({ length: 24 }, (_, i) => i.toString().padStart(2, '0'));
		const data = hours.map(hour => {
			const found = stats.hourlyOccupancy.find((h: any) => h.hour === hour);
			return found ? found.count : 0;
		});

		chart = new Chart(chartCanvas, {
			type: 'line',
			data: {
				labels: hours.map(h => `${h}:00`),
				datasets: [{
					label: 'Kendaraan Masuk',
					data,
					borderColor: 'rgb(37, 99, 235)',
					backgroundColor: 'rgba(37, 99, 235, 0.1)',
					tension: 0.4,
					fill: true
				}]
			},
			options: {
				responsive: true,
				maintainAspectRatio: false,
				plugins: {
					legend: {
						display: true,
						position: 'top'
					},
					title: {
						display: true,
						text: 'Grafik Okupansi Hari Ini'
					}
				},
				scales: {
					y: {
						beginAtZero: true,
						ticks: {
							stepSize: 1
						}
					}
				}
			}
		});
	}

	function formatDate(dateString: string) {
		const date = new Date(dateString);
		return date.toLocaleString('id-ID', {
			day: '2-digit',
			month: 'short',
			hour: '2-digit',
			minute: '2-digit'
		});
	}

	function formatCurrency(amount: number) {
		return new Intl.NumberFormat('id-ID', {
			style: 'currency',
			currency: 'IDR',
			minimumFractionDigits: 0
		}).format(amount);
	}

	onMount(() => {
		fetchStats();
		const interval = setInterval(fetchStats, 30000); // Refresh every 30 seconds
		return () => clearInterval(interval);
	});
</script>

<div class="space-y-6">
	<div>
		<h1 class="text-3xl font-bold text-gray-900">Dashboard Parkir</h1>
		<p class="text-gray-600 mt-1">Sistem manajemen parkir real-time</p>
	</div>

	{#if loading}
		<div class="text-center py-12">
			<p class="text-gray-500">Memuat data...</p>
		</div>
	{:else if stats}
		<!-- Stats Cards -->
		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
			<StatsCard
				title="Total Spot Parkir"
				value={stats.total}
				icon={Square}
				color="blue"
			/>
			<StatsCard
				title="Spot Terisi"
				value={stats.occupied}
				icon={Car}
				color="red"
			/>
			<StatsCard
				title="Spot Tersedia"
				value={stats.available}
				icon={CheckCircle}
				color="green"
			/>
			<StatsCard
				title="Tingkat Okupansi"
				value="{stats.occupancyPercentage}%"
				icon={TrendingUp}
				color="purple"
			/>
			<StatsCard
				title="Kendaraan Hari Ini"
				value={stats.todayVehicles}
				icon={Users}
				color="indigo"
			/>
			<StatsCard
				title="Pendapatan Hari Ini"
				value={formatCurrency(stats.todayRevenue)}
				icon={Banknote}
				color="emerald"
			/>
		</div>

		<!-- Chart -->
		<div class="bg-white rounded-lg shadow p-6 border border-gray-200">
			<div style="height: 300px;">
				<canvas bind:this={chartCanvas}></canvas>
			</div>
		</div>

		<!-- Recent Activity -->
		<div class="bg-white rounded-lg shadow border border-gray-200">
			<div class="px-6 py-4 border-b border-gray-200">
				<h2 class="text-lg font-semibold text-gray-900">Aktivitas Terbaru</h2>
			</div>
			<div class="overflow-x-auto">
				<table class="min-w-full divide-y divide-gray-200">
					<thead class="bg-gray-50">
						<tr>
							<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nomor Plat</th>
							<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Spot</th>
							<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Waktu Masuk</th>
							<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
						</tr>
					</thead>
					<tbody class="bg-white divide-y divide-gray-200">
						{#each stats.recentActivity as activity}
							<tr>
								<td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
									{activity.plate_number}
								</td>
								<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
									{activity.spot_number || '-'}
								</td>
								<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
									{formatDate(activity.entry_time)}
								</td>
								<td class="px-6 py-4 whitespace-nowrap">
									{#if activity.exit_time}
										<span class="px-2 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-800">
											Keluar
										</span>
									{:else}
										<span class="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
											Parkir
										</span>
									{/if}
								</td>
							</tr>
						{:else}
							<tr>
								<td colspan="4" class="px-6 py-8 text-center text-gray-500">
									Belum ada aktivitas
								</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		</div>
	{/if}
</div>
