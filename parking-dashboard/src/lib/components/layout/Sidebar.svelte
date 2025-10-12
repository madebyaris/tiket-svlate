<script lang="ts">
	import { page } from '$app/stores';
	import { Home, Square, ArrowRight, ArrowLeft, History, ChevronLeft, Car } from 'lucide-svelte';
	import QuickStats from './QuickStats.svelte';

	interface Props {
		collapsed: boolean;
		onToggle?: () => void;
	}

	let { collapsed, onToggle }: Props = $props();

	const navItems = [
		{ href: '/', label: 'Dashboard', icon: Home, badge: '' },
		{ href: '/spots', label: 'Kelola Spot', icon: Square, badge: 'available' },
		{ href: '/entry', label: 'Kendaraan Masuk', icon: ArrowRight, badge: '' },
		{ href: '/exit', label: 'Kendaraan Keluar', icon: ArrowLeft, badge: '' },
		{ href: '/history', label: 'Riwayat', icon: History, badge: 'today' }
	];

	function isActive(path: string): boolean {
		return $page.url.pathname === path;
	}

	function handleToggle() {
		onToggle?.();
	}
</script>

<aside
	class="fixed left-0 top-0 h-full bg-gradient-to-b from-slate-900 to-slate-800 text-gray-300 transition-all duration-300 z-40 flex flex-col shadow-2xl"
	class:w-64={!collapsed}
	class:w-20={collapsed}
	aria-label="Sidebar navigation"
>
	<!-- Logo Area -->
	<div class="p-4 border-b border-slate-700">
		<div class="flex items-center gap-3">
			<div class="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center flex-shrink-0">
				<Car class="w-6 h-6 text-white" />
			</div>
			{#if !collapsed}
				<div class="overflow-hidden">
					<h1 class="text-white font-bold text-lg whitespace-nowrap">Parkir Dashboard</h1>
					<p class="text-xs text-gray-400 whitespace-nowrap">Sistem Manajemen</p>
				</div>
			{/if}
		</div>
	</div>

	<!-- Navigation Items -->
	<nav class="flex-1 px-3 py-4 space-y-1 overflow-y-auto" aria-label="Main navigation">
		{#each navItems as item}
			<a
				href={item.href}
				class="flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 group relative"
				class:bg-primary-600={isActive(item.href)}
				class:text-white={isActive(item.href)}
				class:hover:bg-slate-700={!isActive(item.href)}
				class:justify-center={collapsed}
				aria-current={isActive(item.href) ? 'page' : undefined}
				title={collapsed ? item.label : undefined}
			>
				<!-- Active Indicator -->
				{#if isActive(item.href)}
					<div class="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-white rounded-r-full"></div>
				{/if}

				<svelte:component 
					this={item.icon} 
					class="{isActive(item.href) ? 'w-5 h-5 flex-shrink-0 transition-transform group-hover:scale-110 text-white' : 'w-5 h-5 flex-shrink-0 transition-transform group-hover:scale-110 text-gray-400'}"
				/>
				
				{#if !collapsed}
					<span class="font-medium text-sm whitespace-nowrap overflow-hidden text-ellipsis">
						{item.label}
					</span>
				{/if}

				<!-- Badge placeholder for future use -->
				{#if !collapsed && item.badge}
					<span class="ml-auto text-xs bg-slate-700 px-2 py-0.5 rounded-full">
						{item.badge}
					</span>
				{/if}
			</a>
		{/each}
	</nav>

	<!-- Quick Stats Widget -->
	{#if !collapsed}
		<div class="px-3 pb-4">
			<QuickStats />
		</div>
	{/if}

	<!-- Collapse Button -->
	<div class="p-3 border-t border-slate-700">
		<button
			onclick={handleToggle}
			class="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-slate-700 hover:bg-slate-600 transition-colors text-gray-300 hover:text-white"
			aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
			title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
		>
			<ChevronLeft 
				class="{collapsed ? 'w-5 h-5 transition-transform duration-300 rotate-180' : 'w-5 h-5 transition-transform duration-300'}" 
			/>
			{#if !collapsed}
				<span class="text-sm font-medium">Collapse</span>
			{/if}
		</button>
	</div>
</aside>

<style>
	/* Custom scrollbar for sidebar */
	nav::-webkit-scrollbar {
		width: 4px;
	}

	nav::-webkit-scrollbar-track {
		background: transparent;
	}

	nav::-webkit-scrollbar-thumb {
		background: rgba(148, 163, 184, 0.3);
		border-radius: 2px;
	}

	nav::-webkit-scrollbar-thumb:hover {
		background: rgba(148, 163, 184, 0.5);
	}
</style>

