<script lang="ts">
	import { onMount } from 'svelte';
	import { Clock, Car, Banknote, Menu } from 'lucide-svelte';

	interface Props {
		onMenuClick?: () => void;
		collapsed?: boolean;
	}

	let { onMenuClick, collapsed = false }: Props = $props();

	let currentTime = $state('');
	let stats = $state({ available: 20, total: 20, todayRevenue: 0 });

	function updateTime() {
		const now = new Date();
		currentTime = now.toLocaleTimeString('id-ID', { 
			hour: '2-digit', 
			minute: '2-digit',
			second: '2-digit'
		}) + ' WIB';
	}

	async function fetchTopBarStats() {
		try {
			const response = await fetch('/api/stats');
			const data = await response.json();
			stats = {
				available: data.available,
				total: data.total,
				todayRevenue: data.todayRevenue
			};
		} catch (error) {
			console.error('Error fetching stats:', error);
		}
	}

	function formatCurrency(amount: number) {
		return new Intl.NumberFormat('id-ID', {
			style: 'currency',
			currency: 'IDR',
			minimumFractionDigits: 0
		}).format(amount).replace('Rp', '');
	}

	onMount(() => {
		updateTime();
		fetchTopBarStats();
		
		const timeInterval = setInterval(updateTime, 1000);
		const statsInterval = setInterval(fetchTopBarStats, 30000);
		
		return () => {
			clearInterval(timeInterval);
			clearInterval(statsInterval);
		};
	});
</script>

<header 
	class="fixed top-0 right-0 bg-white border-b border-gray-200 z-30 transition-all duration-300 shadow-sm"
	class:left-64={!collapsed}
	class:left-20={collapsed}
	class:left-0={false}
>
	<div class="flex items-center justify-between px-6 py-4">
		<!-- Mobile Menu Button -->
		<button
			onclick={onMenuClick}
			class="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
			aria-label="Toggle menu"
		>
			<Menu class="w-6 h-6 text-gray-600" />
		</button>

		<!-- Page Title - Hidden on mobile, shown on desktop -->
		<div class="hidden md:block">
			<h2 class="text-lg font-semibold text-gray-900">Selamat Datang</h2>
			<p class="text-sm text-gray-500">Pantau parkir real-time</p>
		</div>

		<!-- Stats Bar -->
		<div class="flex items-center gap-4 md:gap-6">
			<!-- Clock -->
			<div class="hidden sm:flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-lg">
				<Clock class="w-4 h-4 text-gray-500" />
				<span class="text-sm font-medium text-gray-700">{currentTime}</span>
			</div>

			<!-- Parking Availability -->
			<div class="flex items-center gap-2 px-3 py-2 bg-green-50 rounded-lg">
				<Car class="w-4 h-4 text-green-600" />
				<span class="text-sm font-semibold text-green-700">
					{stats.available}/{stats.total}
				</span>
				<span class="hidden sm:inline text-xs text-green-600">Tersedia</span>
			</div>

			<!-- Revenue Today -->
			<div class="hidden md:flex items-center gap-2 px-3 py-2 bg-primary-50 rounded-lg">
				<Banknote class="w-4 h-4 text-primary-600" />
				<span class="text-sm font-semibold text-primary-700">
					Rp {formatCurrency(stats.todayRevenue)}
				</span>
			</div>
		</div>
	</div>
</header>

