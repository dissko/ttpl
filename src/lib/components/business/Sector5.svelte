<script lang="ts">
  import Sector2Item from './Sector2Item.svelte';
  export let reports: { date: string; fileLink: string; title: string; description: string; image: string; link: string}[] = [];

  const heading = 'Health and Professional Services';
  const topThree = reports.slice(0, 3);
</script>

<section class="py-8">
  <h2 class="text-3xl font-bold mb-4">{heading}</h2>

  {#if topThree.length === 0}
    <p class="text-base-content/70">No Sector 5 available.</p>
  {:else}
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      {#each topThree as item}
        <Sector2Item date={item.date}
        image={item.image}
        title={item.title}
        description={item.description}
        link={item.link}
        is5={true} />
      {/each}
    </div>


  {/if}
</section>
    <!-- Single View All link -->
    <div class="mt-6 text-center">
        <a
            href="/business/minutes4"
            class="btn btn-secondary"
        >
            View All {heading}
        </a>
    </div>
