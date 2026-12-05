<script lang="ts">
	import { BRAND } from '#lib/brand';
	interface Props {
		height?: number;
		width?: number;
	}
	let { height = 200, width = 200 }: Props = $props();
</script>

<img
	class="c object-contain"
	{height}
	{width}
	src={BRAND.logoPath}
	alt="Ironclad Compliance by Iron City IT Advisors"
	data-testid="logo-image"
/>
