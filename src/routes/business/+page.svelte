<script lang="ts">
	import PageHeader from '$lib/components/PageHeader.svelte';
	import Sector2 from '$lib/components/business/Sector2.svelte';
	import Sector3 from '$lib/components/business/Sector3.svelte';
    import Sector4 from '$lib/components/business/Sector4.svelte';

	import SvelteSeo from 'svelte-seo';

	export let data: {
		
		sector2: {
			date: string;
			fileLink: string;
		}[];
		sector3: {
			date: string;
			fileLink: string;
        }[];
        sector4: {
            date: string;
            fileLink: string;
		}[];
	};

	const { sector2, sector3, sector4 } = data;
</script>

<SvelteSeo
	title="Local Businesses- Tyendinaga Township Public Library"
	description="See some local businesses from different sectors."
	canonical="https://ttpl.ca/business"
	keywords="tyendinaga, shannonville, belleville, ontario, library, books, events, community, resources"
/>

<PageHeader
	title="Local Businesses"
	subtitle="See some local businesses from different sectors."
	
/>

<main class="bg-base-100">
	<div class="container mx-auto px-4 py-8">
		<sector2 meeting={sector2} />
        <sector3 meeting={sector3} />
        <sector4 reports={sector4} />
	</div>
</main>




