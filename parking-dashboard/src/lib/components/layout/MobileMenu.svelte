<script lang="ts">
	import { page } from '$app/stores';
	import { Home, Square, ArrowRight, ArrowLeft, History, X, Car } from 'lucide-svelte';

	interface Props {
		isOpen?: boolean;
		onClose?: () => void;
	}

	let { isOpen = false, onClose }: Props = $props();

	const navItems = [
		{ href: '/', label: 'Dashboard', icon: Home },
		{ href: '/spots', label: 'Kelola Spot', icon: Square },
		{ href: '/entry', label: 'Kendaraan Masuk', icon: ArrowRight },
		{ href: '/exit', label: 'Kendaraan Keluar', icon: ArrowLeft },
		{ href: '/history', label: 'Riwayat', icon: History }
	];

	function isActive(path: string): boolean {
		return $page.url.pathname === path;
	}

	function handleLinkClick() {
		onClose?.();
	}
</script>

<!-- Overlay -->
{#if isOpen}
	<div
		class="fixed inset-0 bg-black/50 z-50 lg:hidden transition-opacity"
		onclick={onClose}
		role="button"
		tabindex="-1"
		aria-label="Close menu"
	></div>
{/if}

<!-- Mobile Sidebar -->
<aside
	class="fixed top-0 left-0 h-full w-64 bg-gradient-to-b from-slate-900 to-slate-800 text-gray-300 z-50 lg:hidden transform transition-transform duration-300 shadow-2xl"
	class:translate-x-0={isOpen}
	class:-translate-x-full={!isOpen}
	aria-label="Mobile navigation"
>
	<!-- Header -->
	<div class="p-4 border-b border-slate-700 flex items-center justify-between">
		<div class="flex items-center gap-3">
			<div class="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
				<Car class="w-6 h-6 text-white" />
			</div>
			<div>
				<h1 class="text-white font-bold text-lg">Parkir Dashboard</h1>
				<p class="text-xs text-gray-400">Sistem Manajemen</p>
			</div>
		</div>
		<button
			onclick={onClose}
			class="p-2 rounded-lg hover:bg-slate-700 transition-colors"
			aria-label="Close menu"
		>
			<X class="w-5 h-5 text-gray-400" />
		</button>
	</div>

	<!-- Navigation -->
	<nav class="p-3 space-y-1">
		{#each navItems as item}
			<a
				href={item.href}
				onclick={handleLinkClick}
				class="flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 relative"
				class:bg-primary-600={isActive(item.href)}
				class:text-white={isActive(item.href)}
				class:hover:bg-slate-700={!isActive(item.href)}
				aria-current={isActive(item.href) ? 'page' : undefined}
			>
				{#if isActive(item.href)}
					<div class="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-white rounded-r-full"></div>
				{/if}

				<svelte:component 
					this={item.icon} 
					class="{isActive(item.href) ? 'w-5 h-5 text-white' : 'w-5 h-5 text-gray-400'}"
				/>
				
				<span class="font-medium text-sm">
					{item.label}
				</span>
			</a>
		{/each}
	</nav>
</aside>

