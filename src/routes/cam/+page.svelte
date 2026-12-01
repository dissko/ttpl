<script lang="ts">
    import PageHeader from '$lib/components/PageHeader.svelte';
    import FeaturedCard from '$lib/components/FeaturedCard.svelte';
	  import MaxWidthContainer from '$lib/components/MaxWidthContainer.svelte';
    import type { Event } from '$lib';
    import SvelteSeo from 'svelte-seo';
    // Define an interface for cam data

    export let data: {
        cam: Event[];
    }
    const { cam } = data;
  
  </script>
  
  <SvelteSeo
    title="Bird Cam Pictures - Tyendinaga Township Public Library"
    description="Some pictures from our bird cam."
    canonical="https://ttpl.ca/cam"
    keywords="tyendinaga, shannonville, belleville, ontario, library, books, events, community, resources" />
  <!-- Reusable Page Header -->
  <PageHeader 
    title="Bird Cam Pictures"
    subtitle="Some pictures from our bird cam."  />
  
  <main class="bg-base-100 py-8">
    <MaxWidthContainer>
      {#if cam.length > 0}
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4">
          {#each events as event}
            <FeaturedCard 
              title={cam.title}
              description={cam.description}
              image={cam.image}
              buttonText={cam.buttonText}
              buttonLink={cam.link}
              date={cam.date} />
          {/each}
        </div>
      {:else}
        <div class="text-center py-12">
          <p class="text-xl text-gray-600">
            No bird cam pictures at the moment. Please check back soon!
          </p>
        </div>
      {/if}
    </MaxWidthContainer>
  </main>
