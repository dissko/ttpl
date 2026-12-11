<script lang="ts">
	import MaxWidthContainer from '$lib/components/MaxWidthContainer.svelte';
	import SvelteSeo from 'svelte-seo';
	import Sector2List from '$lib/components/business/Sector2List.svelte';

	export let data: {
		sector6: {
			date: string;
			fileLink: string;
   
            title: string;
                
            description: string;
            image: string;
            link: string;
		}[];
	};

	const { sector6 } = data;
</script>

<SvelteSeo
	title="Community and Recreation- Tyendinaga Township Public Library"
	description="Community and Recreation"
	canonical="https://ttpl.ca/business/minutes5"
	keywords="tyendinaga, shannonville, belleville, ontario, library, books, events, community, resources"
/>
<MaxWidthContainer>
	<div class="breadcrumbs p-4 text-sm">
		<ul>
			<li><a href="/business">Local Businesses</a></li>
			<li>Community and Recreation</li>
		</ul>
	</div>
	<main class="bg-base-100">
		<div class="container mx-auto my-4 px-4">
			<Sector2List minutes={sector6} />
		</div>
	</main>
</MaxWidthContainer>
