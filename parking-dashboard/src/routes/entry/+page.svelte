<script lang="ts">
	import { onMount } from 'svelte';
	import { ArrowRight, Car } from 'lucide-svelte';

	interface ParkingSpot {
		id: number;
		spot_number: string;
		status: string;
	}

	let availableSpots: ParkingSpot[] = $state([]);
	let plateNumber = $state('');
	let selectedSpotId = $state<number | null>(null);
	let loading = $state(true);
	let submitting = $state(false);

	async function fetchAvailableSpots() {
		try {
			const response = await fetch('/api/spots');
			const allSpots = await response.json();
			availableSpots = allSpots.filter((spot: ParkingSpot) => spot.status === 'tersedia');
		} catch (error) {
			console.error('Error fetching spots:', error);
		} finally {
			loading = false;
		}
	}

	async function handleSubmit() {
		if (!plateNumber.trim() || !selectedSpotId) {
			alert('Mohon lengkapi semua data!');
			return;
		}

		submitting = true;
		try {
			const response = await fetch('/api/vehicles/entry', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					plate_number: plateNumber.trim().toUpperCase(),
					spot_id: selectedSpotId
				})
			});

			const result = await response.json();

			if (response.ok) {
				alert('Kendaraan berhasil masuk!');
				plateNumber = '';
				selectedSpotId = null;
				await fetchAvailableSpots();
			} else {
				alert(result.error || 'Gagal mencatat kendaraan masuk');
			}
		} catch (error) {
			alert('Terjadi kesalahan saat mencatat kendaraan masuk');
		} finally {
			submitting = false;
		}
	}

	onMount(() => {
		fetchAvailableSpots();
	});
</script>

<div class="space-y-6">
	<div>
		<h1 class="text-3xl font-bold text-gray-900">Kendaraan Masuk</h1>
		<p class="text-gray-600 mt-1">Catat kendaraan yang masuk ke area parkir</p>
	</div>

	{#if loading}
		<div class="text-center py-12">
			<p class="text-gray-500">Memuat data...</p>
		</div>
	{:else}
		<div class="max-w-2xl mx-auto">
			<div class="bg-white rounded-lg shadow-lg border border-gray-200 p-8">
				<div class="flex items-center justify-center mb-6">
					<div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
						<ArrowRight class="w-8 h-8 text-green-600" />
					</div>
				</div>

				<form onsubmit={(e) => { e.preventDefault(); handleSubmit(); }} class="space-y-6">
					<!-- Plate Number -->
					<div>
						<label for="plateNumber" class="block text-sm font-medium text-gray-700 mb-2">
							Nomor Plat Kendaraan
						</label>
						<input
							type="text"
							id="plateNumber"
							bind:value={plateNumber}
							class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-lg"
							placeholder="contoh: B 1234 XYZ"
							required
						/>
					</div>

					<!-- Entry Time (Auto) -->
					<div>
						<label class="block text-sm font-medium text-gray-700 mb-2">
							Waktu Masuk
						</label>
						<input
							type="text"
							value={new Date().toLocaleString('id-ID')}
							class="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-600"
							disabled
						/>
					</div>

					<!-- Parking Spot Selection -->
					<div>
						<label for="spotSelect" class="block text-sm font-medium text-gray-700 mb-2">
							Pilih Spot Parkir
						</label>
						{#if availableSpots.length === 0}
							<div class="p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-yellow-800">
								Tidak ada spot parkir yang tersedia saat ini
							</div>
						{:else}
							<select
								id="spotSelect"
								bind:value={selectedSpotId}
								class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
								required
							>
								<option value={null}>-- Pilih Spot --</option>
								{#each availableSpots as spot}
									<option value={spot.id}>
										{spot.spot_number}
									</option>
								{/each}
							</select>
							<p class="mt-2 text-sm text-gray-500">
								{availableSpots.length} spot tersedia
							</p>
						{/if}
					</div>

					<!-- Submit Button -->
					<button
						type="submit"
						class="w-full py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
						disabled={submitting || availableSpots.length === 0}
					>
						<Car class="w-5 h-5 mr-2" />
						{submitting ? 'Memproses...' : 'Catat Kendaraan Masuk'}
					</button>
				</form>
			</div>

			<!-- Info Box -->
			<div class="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
				<h3 class="font-semibold text-blue-900 mb-2">Informasi:</h3>
				<ul class="text-sm text-blue-800 space-y-1">
					<li>• Tarif parkir: Rp 2.000 per jam</li>
					<li>• Sistem akan otomatis menghitung durasi parkir</li>
					<li>• Pastikan nomor plat sudah benar sebelum submit</li>
				</ul>
			</div>
		</div>
	{/if}
</div>

