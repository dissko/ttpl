<script lang="ts">
	import MaxWidthContainer from '$lib/components/MaxWidthContainer.svelte';
	import SvelteSeo from 'svelte-seo';
	import Sector2List from '$lib/components/business/Sector2List.svelte';

	export let data: {
		sector3: {
			date: string;
			fileLink: string;
   
            title: string;
                
            description: string;
            image: string;
            link: string;
		}[];
	};

	const { sector3 } = data;
</script>

<SvelteSeo
	title="Farms and Agriculture - Tyendinaga Township Public Library"
	description="Farms and Agriculture"
	canonical="https://ttpl.ca/business/minutes2"
	keywords="tyendinaga, shannonville, belleville, ontario, library, books, events, community, resources"
/>
<MaxWidthContainer>
	<div class="breadcrumbs p-4 text-sm">
		<ul>
			<li><a href="/business">Local Businesses</a></li>
			<li>Farms and Agriculture</li>
		</ul>
	</div>
	<main class="bg-base-100">
		<div class="container mx-auto my-4 px-4">
			<Sector2List minutes={sector3} />
		</div>
	</main>
</MaxWidthContainer>
