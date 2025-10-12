<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	import Sidebar from '$lib/components/layout/Sidebar.svelte';
	import TopBar from '$lib/components/layout/TopBar.svelte';
	import MobileMenu from '$lib/components/layout/MobileMenu.svelte';
	import Breadcrumbs from '$lib/components/layout/Breadcrumbs.svelte';

	let { children } = $props();
	
	let sidebarCollapsed = $state(false);
	let mobileMenuOpen = $state(false);

	function toggleSidebar() {
		sidebarCollapsed = !sidebarCollapsed;
	}

	function toggleMobileMenu() {
		mobileMenuOpen = !mobileMenuOpen;
	}

	function closeMobileMenu() {
		mobileMenuOpen = false;
	}
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Parkir Dashboard - Sistem Manajemen Parkir</title>
</svelte:head>

<div class="min-h-screen bg-gray-50">
	<!-- Desktop Sidebar -->
	<div class="hidden lg:block">
		<Sidebar collapsed={sidebarCollapsed} onToggle={toggleSidebar} />
	</div>

	<!-- Mobile Menu -->
	<MobileMenu isOpen={mobileMenuOpen} onClose={closeMobileMenu} />

	<!-- Top Bar -->
	<TopBar collapsed={sidebarCollapsed} onMenuClick={toggleMobileMenu} />

	<!-- Main Content -->
	<main 
		class="pt-20 transition-all duration-300"
		class:lg:ml-64={!sidebarCollapsed}
		class:lg:ml-20={sidebarCollapsed}
	>
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
			<Breadcrumbs />
			{@render children?.()}
		</div>
	</main>
</div>
