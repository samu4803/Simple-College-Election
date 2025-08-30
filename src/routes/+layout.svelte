<script>
	import { fade } from 'svelte/transition';
    let {data,children}=$props();
</script>

{#key data.pathname}
<div in:fade={{ duration: 300, delay: 400 }} out:fade={{ duration: 300 }}>
		{@render children?.()}
	</div>
{/key}