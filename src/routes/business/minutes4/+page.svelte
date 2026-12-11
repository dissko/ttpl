<script lang="ts">
	import MaxWidthContainer from '$lib/components/MaxWidthContainer.svelte';
	import SvelteSeo from 'svelte-seo';
	import Sector2List from '$lib/components/business/Sector2List.svelte';

	export let data: {
		sector5: {
			date: string;
			fileLink: string;
   
            title: string;
                
            description: string;
            image: string;
            link: string;
		}[];
	};

	const { sector5 } = data;
</script>

<SvelteSeo
	title="Health and Professional Services - Tyendinaga Township Public Library"
	description="Health and Professional Services"
	canonical="https://ttpl.ca/business/minutes5"
	keywords="tyendinaga, shannonville, belleville, ontario, library, books, events, community, resources"
/>
<MaxWidthContainer>
	<div class="breadcrumbs p-4 text-sm">
		<ul>
			<li><a href="/business">Local Businesses</a></li>
			<li>Health and Professional Services</li>
		</ul>
	</div>
	<main class="bg-base-100">
		<div class="container mx-auto my-4 px-4">
			<Sector2List minutes={sector5} />
		</div>
	</main>
</MaxWidthContainer>
