<script lang="ts">
	import { onMount } from 'svelte';
	import { TrendingUp, DollarSign } from 'lucide-svelte';

	interface Stats {
		occupied: number;
		total: number;
		occupancyPercentage: number;
		todayRevenue: number;
	}

	let stats = $state<Stats>({ occupied: 0, total: 20, occupancyPercentage: 0, todayRevenue: 0 });

	async function fetchQuickStats() {
		try {
			const response = await fetch('/api/stats');
			const data = await response.json();
			stats = {
				occupied: data.occupied,
				total: data.total,
				occupancyPercentage: data.occupancyPercentage,
				todayRevenue: data.todayRevenue
			};
		} catch (error) {
			console.error('Error fetching quick stats:', error);
		}
	}

	function formatCurrency(amount: number) {
		return new Intl.NumberFormat('id-ID', {
			style: 'currency',
			currency: 'IDR',
			minimumFractionDigits: 0
		}).format(amount);
	}

	onMount(() => {
		fetchQuickStats();
		const interval = setInterval(fetchQuickStats, 30000); // Update every 30 seconds
		return () => clearInterval(interval);
	});
</script>

<div class="bg-slate-700/50 rounded-lg p-3 space-y-3">
	<!-- Occupancy -->
	<div>
		<div class="flex items-center gap-2 mb-2">
			<TrendingUp class="w-4 h-4 text-primary-400" />
			<span class="text-xs font-semibold text-gray-300 uppercase tracking-wide">Okupansi</span>
		</div>
		
		<!-- Progress Bar -->
		<div class="relative h-2 bg-slate-600 rounded-full overflow-hidden mb-2">
			<div 
				class="absolute h-full rounded-full transition-all duration-500"
				class:bg-green-500={stats.occupancyPercentage < 50}
				class:bg-yellow-500={stats.occupancyPercentage >= 50 && stats.occupancyPercentage < 80}
				class:bg-red-500={stats.occupancyPercentage >= 80}
				style="width: {stats.occupancyPercentage}%"
			></div>
		</div>
		
		<div class="flex items-baseline justify-between">
			<span class="text-2xl font-bold text-white">{stats.occupancyPercentage}%</span>
			<span class="text-xs text-gray-400">{stats.total - stats.occupied}/{stats.total} Tersedia</span>
		</div>
	</div>

	<!-- Revenue -->
	<div class="pt-3 border-t border-slate-600">
		<div class="flex items-center gap-2 mb-2">
			<DollarSign class="w-4 h-4 text-green-400" />
			<span class="text-xs font-semibold text-gray-300 uppercase tracking-wide">Hari Ini</span>
		</div>
		<div class="text-lg font-bold text-green-400">
			{formatCurrency(stats.todayRevenue)}
		</div>
	</div>
</div>

