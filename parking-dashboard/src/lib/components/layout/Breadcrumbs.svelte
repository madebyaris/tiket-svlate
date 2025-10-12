<script lang="ts">
	import { page } from '$app/stores';
	import { ChevronRight, Home } from 'lucide-svelte';

	const routeNames: Record<string, string> = {
		'/': 'Dashboard',
		'/spots': 'Kelola Spot Parkir',
		'/entry': 'Kendaraan Masuk',
		'/exit': 'Kendaraan Keluar',
		'/history': 'Riwayat Transaksi'
	};

	function getBreadcrumbs(pathname: string) {
		if (pathname === '/') {
			return [{ label: 'Dashboard', href: '/', isLast: true }];
		}

		return [
			{ label: 'Dashboard', href: '/', isLast: false },
			{ label: routeNames[pathname] || pathname, href: pathname, isLast: true }
		];
	}
</script>

<nav aria-label="Breadcrumb" class="mb-6">
	<ol class="flex items-center space-x-2 text-sm">
		{#each getBreadcrumbs($page.url.pathname) as crumb, index}
			<li class="flex items-center">
				{#if index > 0}
					<ChevronRight class="w-4 h-4 text-gray-400 mx-2" />
				{/if}
				
				{#if crumb.isLast}
					<span class="font-semibold text-gray-900 flex items-center gap-2">
						{#if index === 0}
							<Home class="w-4 h-4" />
						{/if}
						{crumb.label}
					</span>
				{:else}
					<a 
						href={crumb.href} 
						class="text-gray-500 hover:text-gray-700 transition-colors flex items-center gap-2"
					>
						{#if index === 0}
							<Home class="w-4 h-4" />
						{/if}
						{crumb.label}
					</a>
				{/if}
			</li>
		{/each}
	</ol>
</nav>

