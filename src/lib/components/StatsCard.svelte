<script lang="ts">
	import type { ComponentType } from 'svelte';

	interface Props {
		title: string;
		value: string | number;
		icon: ComponentType;
		color?: string;
		subtitle?: string;
	}

	let { title, value, icon: Icon, color = 'blue', subtitle }: Props = $props();
</script>

<div class="bg-white rounded-lg shadow p-6 border border-gray-200">
	<div class="flex items-center justify-between">
		<div class="flex-1">
			<p class="text-sm font-medium text-gray-600">{title}</p>
			<p class="text-3xl font-bold text-gray-900 mt-2">{value}</p>
			{#if subtitle}
				<p class="text-sm text-gray-500 mt-1">{subtitle}</p>
			{/if}
		</div>
		<div class="flex-shrink-0">
			<div class="w-12 h-12 bg-{color}-100 rounded-lg flex items-center justify-center">
				<Icon class="w-6 h-6 text-{color}-600" />
			</div>
		</div>
	</div>
</div>

