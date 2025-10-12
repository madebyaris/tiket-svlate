<script lang="ts">
	import { ArrowLeft, Search, Clock, Banknote } from 'lucide-svelte';

	interface Vehicle {
		id: number;
		plate_number: string;
		entry_time: string;
		spot_number: string;
	}

	let searchPlateNumber = $state('');
	let vehicle: Vehicle | null = $state(null);
	let searching = $state(false);
	let processing = $state(false);
	let notFound = $state(false);

	async function searchVehicle() {
		if (!searchPlateNumber.trim()) {
			alert('Masukkan nomor plat kendaraan!');
			return;
		}

		searching = true;
		notFound = false;
		vehicle = null;

		try {
			const response = await fetch(`/api/vehicles/exit?plate_number=${encodeURIComponent(searchPlateNumber.trim())}`);
			
			if (response.ok) {
				vehicle = await response.json();
			} else {
				notFound = true;
			}
		} catch (error) {
			alert('Terjadi kesalahan saat mencari kendaraan');
		} finally {
			searching = false;
		}
	}

	async function processExit() {
		if (!vehicle) return;

		if (!confirm(`Proses keluar untuk kendaraan ${vehicle.plate_number}?`)) {
			return;
		}

		processing = true;
		try {
			const response = await fetch('/api/vehicles/exit', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ vehicle_id: vehicle.id })
			});

			const result = await response.json();

			if (response.ok) {
				alert(
					`Kendaraan berhasil keluar!\n\n` +
					`Durasi: ${result.duration_hours} jam (${result.duration_minutes} menit)\n` +
					`Biaya: ${formatCurrency(result.fee)}`
				);
				searchPlateNumber = '';
				vehicle = null;
			} else {
				alert(result.error || 'Gagal memproses keluar kendaraan');
			}
		} catch (error) {
			alert('Terjadi kesalahan saat memproses keluar kendaraan');
		} finally {
			processing = false;
		}
	}

	function calculateDuration(entryTime: string) {
		const entry = new Date(entryTime);
		const now = new Date();
		const diffMs = now.getTime() - entry.getTime();
		const minutes = Math.ceil(diffMs / (1000 * 60));
		const hours = Math.ceil(minutes / 60);
		return { minutes, hours };
	}

	function calculateFee(entryTime: string) {
		const { hours } = calculateDuration(entryTime);
		return hours * 2000;
	}

	function formatDate(dateString: string) {
		const date = new Date(dateString);
		return date.toLocaleString('id-ID', {
			day: '2-digit',
			month: 'long',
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
</script>

<div class="space-y-6">
	<div>
		<h1 class="text-3xl font-bold text-gray-900">Kendaraan Keluar</h1>
		<p class="text-gray-600 mt-1">Proses keluar kendaraan dan hitung biaya parkir</p>
	</div>

	<div class="max-w-2xl mx-auto">
		<!-- Search Form -->
		<div class="bg-white rounded-lg shadow-lg border border-gray-200 p-8">
			<div class="flex items-center justify-center mb-6">
				<div class="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
					<ArrowLeft class="w-8 h-8 text-red-600" />
				</div>
			</div>

			<form onsubmit={(e) => { e.preventDefault(); searchVehicle(); }} class="space-y-4">
				<div>
					<label for="searchPlate" class="block text-sm font-medium text-gray-700 mb-2">
						Cari Nomor Plat Kendaraan
					</label>
					<div class="flex gap-2">
						<input
							type="text"
							id="searchPlate"
							bind:value={searchPlateNumber}
							class="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-lg"
							placeholder="contoh: B 1234 XYZ"
							required
						/>
						<button
							type="submit"
							class="px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 flex items-center"
							disabled={searching}
						>
							<Search class="w-5 h-5" />
						</button>
					</div>
				</div>

				{#if notFound}
					<div class="p-4 bg-red-50 border border-red-200 rounded-lg text-red-800">
						Kendaraan tidak ditemukan atau sudah keluar
					</div>
				{/if}
			</form>
		</div>

		<!-- Vehicle Details -->
		{#if vehicle}
			<div class="mt-6 bg-white rounded-lg shadow-lg border border-gray-200 p-8">
				<h2 class="text-xl font-bold text-gray-900 mb-6">Detail Kendaraan</h2>
				
				<div class="space-y-4">
					<!-- Plate Number -->
					<div class="flex justify-between py-3 border-b border-gray-200">
						<span class="text-gray-600">Nomor Plat</span>
						<span class="font-semibold text-gray-900 text-lg">{vehicle.plate_number}</span>
					</div>

					<!-- Parking Spot -->
					<div class="flex justify-between py-3 border-b border-gray-200">
						<span class="text-gray-600">Spot Parkir</span>
						<span class="font-semibold text-gray-900">{vehicle.spot_number}</span>
					</div>

					<!-- Entry Time -->
					<div class="flex justify-between py-3 border-b border-gray-200">
						<span class="text-gray-600">Waktu Masuk</span>
						<span class="font-semibold text-gray-900">{formatDate(vehicle.entry_time)}</span>
					</div>

					<!-- Current Time -->
					<div class="flex justify-between py-3 border-b border-gray-200">
						<span class="text-gray-600">Waktu Keluar</span>
						<span class="font-semibold text-gray-900">{formatDate(new Date().toISOString())}</span>
					</div>

					<!-- Duration -->
					<div class="flex justify-between py-3 border-b border-gray-200">
						<div class="flex items-center text-gray-600">
							<Clock class="w-5 h-5 mr-2" />
							Durasi Parkir
						</div>
						<span class="font-semibold text-gray-900">
							{calculateDuration(vehicle.entry_time).hours} jam
							({calculateDuration(vehicle.entry_time).minutes} menit)
						</span>
					</div>

					<!-- Fee -->
					<div class="flex justify-between py-4 bg-primary-50 rounded-lg px-4">
						<div class="flex items-center text-primary-900 font-semibold">
							<Banknote class="w-5 h-5 mr-2" />
							Total Biaya
						</div>
						<span class="font-bold text-primary-900 text-2xl">
							{formatCurrency(calculateFee(vehicle.entry_time))}
						</span>
					</div>
				</div>

				<!-- Process Button -->
				<button
					onclick={processExit}
					class="w-full mt-6 py-3 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
					disabled={processing}
				>
					{processing ? 'Memproses...' : 'Proses Keluar & Bayar'}
				</button>
			</div>
		{/if}

		<!-- Info Box -->
		<div class="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
			<h3 class="font-semibold text-blue-900 mb-2">Informasi Tarif:</h3>
			<ul class="text-sm text-blue-800 space-y-1">
				<li>• Rp 2.000 per jam</li>
				<li>• Durasi dihitung pembulatan ke atas</li>
				<li>• Contoh: 1 jam 15 menit = 2 jam = Rp 4.000</li>
			</ul>
		</div>
	</div>
</div>

