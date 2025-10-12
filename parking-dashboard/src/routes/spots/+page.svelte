<script lang="ts">
	import { onMount } from 'svelte';
	import { Plus, Trash2, Square } from 'lucide-svelte';

	interface ParkingSpot {
		id: number;
		spot_number: string;
		status: string;
		plate_number?: string;
	}

	let spots: ParkingSpot[] = $state([]);
	let loading = $state(true);
	let showAddModal = $state(false);
	let newSpotNumber = $state('');
	let submitting = $state(false);

	async function fetchSpots() {
		try {
			const response = await fetch('/api/spots');
			spots = await response.json();
		} catch (error) {
			console.error('Error fetching spots:', error);
		} finally {
			loading = false;
		}
	}

	async function addSpot() {
		if (!newSpotNumber.trim()) return;

		submitting = true;
		try {
			const response = await fetch('/api/spots', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ spot_number: newSpotNumber.trim().toUpperCase() })
			});

			const result = await response.json();
			
			if (response.ok) {
				alert('Spot parkir berhasil ditambahkan!');
				newSpotNumber = '';
				showAddModal = false;
				await fetchSpots();
			} else {
				alert(result.error || 'Gagal menambahkan spot parkir');
			}
		} catch (error) {
			alert('Terjadi kesalahan saat menambahkan spot parkir');
		} finally {
			submitting = false;
		}
	}

	async function deleteSpot(id: number, spotNumber: string) {
		if (!confirm(`Hapus spot parkir ${spotNumber}?`)) return;

		try {
			const response = await fetch('/api/spots', {
				method: 'DELETE',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ id })
			});

			const result = await response.json();
			
			if (response.ok) {
				alert('Spot parkir berhasil dihapus!');
				await fetchSpots();
			} else {
				alert(result.error || 'Gagal menghapus spot parkir');
			}
		} catch (error) {
			alert('Terjadi kesalahan saat menghapus spot parkir');
		}
	}

	onMount(() => {
		fetchSpots();
	});
</script>

<div class="space-y-6">
	<div class="flex items-center justify-between">
		<div>
			<h1 class="text-3xl font-bold text-gray-900">Kelola Spot Parkir</h1>
			<p class="text-gray-600 mt-1">Atur dan kelola spot parkir yang tersedia</p>
		</div>
		<button
			onclick={() => showAddModal = true}
			class="inline-flex items-center px-4 py-2 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors"
		>
			<Plus class="w-5 h-5 mr-2" />
			Tambah Spot
		</button>
	</div>

	{#if loading}
		<div class="text-center py-12">
			<p class="text-gray-500">Memuat data...</p>
		</div>
	{:else}
		<!-- Stats -->
		<div class="grid grid-cols-1 md:grid-cols-3 gap-4">
			<div class="bg-white rounded-lg shadow p-4 border border-gray-200">
				<p class="text-sm text-gray-600">Total Spot</p>
				<p class="text-2xl font-bold text-gray-900 mt-1">{spots.length}</p>
			</div>
			<div class="bg-white rounded-lg shadow p-4 border border-gray-200">
				<p class="text-sm text-gray-600">Terisi</p>
				<p class="text-2xl font-bold text-red-600 mt-1">
					{spots.filter(s => s.status === 'terisi').length}
				</p>
			</div>
			<div class="bg-white rounded-lg shadow p-4 border border-gray-200">
				<p class="text-sm text-gray-600">Tersedia</p>
				<p class="text-2xl font-bold text-green-600 mt-1">
					{spots.filter(s => s.status === 'tersedia').length}
				</p>
			</div>
		</div>

		<!-- Grid View -->
		<div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
			{#each spots as spot}
				<div
					class="relative bg-white rounded-lg shadow border-2 p-6 transition-all
						{spot.status === 'tersedia' ? 'border-green-500 hover:border-green-600' : 'border-red-500'}"
				>
					<div class="flex flex-col items-center">
						<Square
							class="w-12 h-12 mb-3 {spot.status === 'tersedia' ? 'text-green-600' : 'text-red-600'}"
						/>
						<p class="text-xl font-bold text-gray-900">{spot.spot_number}</p>
						<span
							class="mt-2 px-3 py-1 text-xs font-semibold rounded-full
								{spot.status === 'tersedia' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}"
						>
							{spot.status === 'tersedia' ? 'Tersedia' : 'Terisi'}
						</span>
						{#if spot.plate_number}
							<p class="mt-2 text-sm text-gray-600 text-center">{spot.plate_number}</p>
						{/if}
					</div>
					{#if spot.status === 'tersedia'}
						<button
							onclick={() => deleteSpot(spot.id, spot.spot_number)}
							class="absolute top-2 right-2 p-1 text-gray-400 hover:text-red-600 transition-colors"
							title="Hapus spot"
						>
							<Trash2 class="w-4 h-4" />
						</button>
					{/if}
				</div>
			{/each}
		</div>
	{/if}
</div>

<!-- Add Spot Modal -->
{#if showAddModal}
	<div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
		<div class="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
			<h2 class="text-xl font-bold text-gray-900 mb-4">Tambah Spot Parkir</h2>
			<form onsubmit={(e) => { e.preventDefault(); addSpot(); }}>
				<div class="mb-4">
					<label for="spotNumber" class="block text-sm font-medium text-gray-700 mb-2">
						Nomor Spot (contoh: A1, B5)
					</label>
					<input
						type="text"
						id="spotNumber"
						bind:value={newSpotNumber}
						class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
						placeholder="Masukkan nomor spot"
						required
					/>
				</div>
				<div class="flex gap-3">
					<button
						type="button"
						onclick={() => { showAddModal = false; newSpotNumber = ''; }}
						class="flex-1 px-4 py-2 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
						disabled={submitting}
					>
						Batal
					</button>
					<button
						type="submit"
						class="flex-1 px-4 py-2 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50"
						disabled={submitting}
					>
						{submitting ? 'Menyimpan...' : 'Simpan'}
					</button>
				</div>
			</form>
		</div>
	</div>
{/if}

