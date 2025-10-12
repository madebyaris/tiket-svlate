<script lang="ts">
	import { onMount } from 'svelte';
	import { History, Calendar, Users, Banknote } from 'lucide-svelte';

	interface Transaction {
		id: number;
		plate_number: string;
		parking_spot_number: string;
		entry_time: string;
		exit_time: string;
		duration_minutes: number;
		fee: number;
		created_at: string;
	}

	interface Summary {
		total_vehicles: number;
		total_revenue: number;
	}

	let transactions: Transaction[] = $state([]);
	let summary: Summary = $state({ total_vehicles: 0, total_revenue: 0 });
	let loading = $state(true);
	let selectedDate = $state('');

	async function fetchTransactions() {
		loading = true;
		try {
			const url = selectedDate 
				? `/api/transactions?date=${selectedDate}`
				: '/api/transactions';
			
			const response = await fetch(url);
			const data = await response.json();
			
			transactions = data.transactions;
			summary = data.summary;
		} catch (error) {
			console.error('Error fetching transactions:', error);
		} finally {
			loading = false;
		}
	}

	function formatDate(dateString: string) {
		const date = new Date(dateString);
		return date.toLocaleString('id-ID', {
			day: '2-digit',
			month: 'short',
			year: 'numeric',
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

	function formatDuration(minutes: number) {
		const hours = Math.floor(minutes / 60);
		const mins = minutes % 60;
		return `${hours} jam ${mins} menit`;
	}

	function getTodayDate() {
		const today = new Date();
		return today.toISOString().split('T')[0];
	}

	onMount(() => {
		selectedDate = getTodayDate();
		fetchTransactions();
	});
</script>

<div class="space-y-6">
	<div>
		<h1 class="text-3xl font-bold text-gray-900">Riwayat Transaksi</h1>
		<p class="text-gray-600 mt-1">Lihat riwayat transaksi parkir dan laporan</p>
	</div>

	<!-- Date Filter -->
	<div class="bg-white rounded-lg shadow border border-gray-200 p-4">
		<div class="flex items-center gap-4">
			<Calendar class="w-5 h-5 text-gray-400" />
			<input
				type="date"
				bind:value={selectedDate}
				onchange={fetchTransactions}
				class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
			/>
			<button
				onclick={() => { selectedDate = getTodayDate(); fetchTransactions(); }}
				class="px-4 py-2 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors"
			>
				Hari Ini
			</button>
			<button
				onclick={() => { selectedDate = ''; fetchTransactions(); }}
				class="px-4 py-2 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
			>
				Semua Data
			</button>
		</div>
	</div>

	{#if loading}
		<div class="text-center py-12">
			<p class="text-gray-500">Memuat data...</p>
		</div>
	{:else}
		<!-- Summary Cards -->
		<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
			<div class="bg-white rounded-lg shadow p-6 border border-gray-200">
				<div class="flex items-center justify-between">
					<div>
						<p class="text-sm font-medium text-gray-600">Total Kendaraan</p>
						<p class="text-3xl font-bold text-gray-900 mt-2">{summary.total_vehicles}</p>
					</div>
					<div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
						<Users class="w-6 h-6 text-blue-600" />
					</div>
				</div>
			</div>
			<div class="bg-white rounded-lg shadow p-6 border border-gray-200">
				<div class="flex items-center justify-between">
					<div>
						<p class="text-sm font-medium text-gray-600">Total Pendapatan</p>
						<p class="text-3xl font-bold text-green-600 mt-2">
							{formatCurrency(summary.total_revenue)}
						</p>
					</div>
					<div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
						<Banknote class="w-6 h-6 text-green-600" />
					</div>
				</div>
			</div>
		</div>

		<!-- Transactions Table -->
		<div class="bg-white rounded-lg shadow border border-gray-200">
			<div class="px-6 py-4 border-b border-gray-200">
				<div class="flex items-center">
					<History class="w-5 h-5 text-gray-400 mr-2" />
					<h2 class="text-lg font-semibold text-gray-900">Daftar Transaksi</h2>
					<span class="ml-3 text-sm text-gray-500">({transactions.length} transaksi)</span>
				</div>
			</div>
			<div class="overflow-x-auto">
				<table class="min-w-full divide-y divide-gray-200">
					<thead class="bg-gray-50">
						<tr>
							<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">No</th>
							<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nomor Plat</th>
							<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Spot</th>
							<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Masuk</th>
							<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Keluar</th>
							<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Durasi</th>
							<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Biaya</th>
						</tr>
					</thead>
					<tbody class="bg-white divide-y divide-gray-200">
						{#each transactions as transaction, index}
							<tr class="hover:bg-gray-50">
								<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
									{index + 1}
								</td>
								<td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
									{transaction.plate_number}
								</td>
								<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
									{transaction.parking_spot_number || '-'}
								</td>
								<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
									{formatDate(transaction.entry_time)}
								</td>
								<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
									{formatDate(transaction.exit_time)}
								</td>
								<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
									{formatDuration(transaction.duration_minutes)}
								</td>
								<td class="px-6 py-4 whitespace-nowrap text-sm font-semibold text-green-600">
									{formatCurrency(transaction.fee)}
								</td>
							</tr>
						{:else}
							<tr>
								<td colspan="7" class="px-6 py-12 text-center text-gray-500">
									<History class="w-12 h-12 text-gray-300 mx-auto mb-3" />
									<p>Belum ada transaksi{selectedDate ? ' untuk tanggal ini' : ''}</p>
								</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		</div>
	{/if}
</div>

