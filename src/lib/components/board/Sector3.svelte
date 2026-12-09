<script lang="ts">
  import Sector2Item from './Sector2Item.svelte';
  export let meeting: { date: string; fileLink: string }[] = [];

  const heading = 'Sector3';
  const topThree = meeting.slice(0, 3);
</script>

<section class="py-8">
  <h2 class="text-3xl font-bold mb-4">{heading}</h2>

  {#if topThree.length === 0}
    <p class="text-base-content/70">No sector 3 available.</p>
  {:else}
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      {#each topThree as item}
        <MeetingMinuteItem date={item.date} fileLink={item.fileLink} isAgenda={true} />
      {/each}
    </div>


  {/if}
</section>
