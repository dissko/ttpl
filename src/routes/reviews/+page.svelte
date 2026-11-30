<!-- src/routes/resources/+page.svelte -->
<script lang="ts">
	import PageHeader from "$lib/components/PageHeader.svelte";
  import ResourceList from "$lib/components/resources/ResourceList.svelte";
  import type { Resource } from "$lib";
  import SvelteSeo from "svelte-seo";
  export let data: { resources: Resource[] };
  const { resources } = data;
   

  </script>
  
  <SvelteSeo
    title="Nature Book Reviews - Tyendinaga Township Public Library"
    description="Some book recommendations for Nature lovers."
    canonical="https://ttpl.ca/reviews"
    keywords="tyendinaga, shannonville, belleville, ontario, library, books, events, community, resources"/>
  <!-- Page Header -->
  <PageHeader 
    title="Nature Book Reviews"
    subtitle="Some Book recommendations for Nature lovers" />
  
  <main class="bg-base-100 py-8">
    <div class="container mx-auto px-4">
      <ResourceList {resources} />
    </div>
  </main>
  
  
