<script lang="ts">
	import MaxWidthContainer from '$lib/components/MaxWidthContainer.svelte';
	import SvelteSeo from 'svelte-seo';
	import Sector2List from '$lib/components/business/Sector2List.svelte';

	export let data: {
		sector2: {
			date: string;
			fileLink: string;
   
            title: string;
                
            description: string;
            image: string;
            link: string;
		}[];
	};

	const { sector2 } = data;
</script>

<SvelteSeo
	title="Eat, Drink and Shop - Tyendinaga Township Public Library"
	description="View Eat, Drink and Shop."
	canonical="https://ttpl.ca/business/minutes"
	keywords="tyendinaga, shannonville, belleville, ontario, library, books, events, community, resources"
/>
<MaxWidthContainer>
	<div class="breadcrumbs p-4 text-sm">
		<ul>
			<li><a href="/business">Local Businesses</a></li>
			<li>Eat, Drink and Shop</li>
		</ul>
	</div>
	<main class="bg-base-100">
		<div class="container mx-auto my-4 px-4">
			<Sector2List minutes={sector2} />
		</div>
	</main>
</MaxWidthContainer>
