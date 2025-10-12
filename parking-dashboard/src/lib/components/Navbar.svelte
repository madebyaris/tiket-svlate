<script lang="ts">
	import { page } from '$app/stores';
	import { Home, Square, ArrowRight, ArrowLeft, History } from 'lucide-svelte';

	const navItems = [
		{ href: '/', label: 'Dashboard', icon: Home },
		{ href: '/spots', label: 'Kelola Spot', icon: Square },
		{ href: '/entry', label: 'Kendaraan Masuk', icon: ArrowRight },
		{ href: '/exit', label: 'Kendaraan Keluar', icon: ArrowLeft },
		{ href: '/history', label: 'Riwayat', icon: History }
	];

	let isActive = (path: string) => $page.url.pathname === path;
</script>

<nav class="bg-white shadow-sm border-b border-gray-200">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="flex justify-between h-16">
			<div class="flex">
				<div class="flex-shrink-0 flex items-center">
					<h1 class="text-xl font-bold text-primary-600">🚗 Parkir Dashboard</h1>
				</div>
				<div class="hidden sm:ml-8 sm:flex sm:space-x-4">
					{#each navItems as item}
						<a
							href={item.href}
							class="inline-flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors
								{isActive(item.href)
								? 'bg-primary-100 text-primary-700'
								: 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'}"
						>
							<svelte:component this={item.icon} class="w-4 h-4 mr-2" />
							{item.label}
						</a>
					{/each}
				</div>
			</div>
		</div>
	</div>
	<!-- Mobile menu -->
	<div class="sm:hidden border-t border-gray-200">
		<div class="px-2 pt-2 pb-3 space-y-1">
			{#each navItems as item}
				<a
					href={item.href}
					class="flex items-center px-3 py-2 text-base font-medium rounded-md
						{isActive(item.href)
						? 'bg-primary-100 text-primary-700'
						: 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'}"
				>
					<svelte:component this={item.icon} class="w-5 h-5 mr-3" />
					{item.label}
				</a>
			{/each}
		</div>
	</div>
</nav>

