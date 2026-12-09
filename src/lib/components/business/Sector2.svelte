<!-- src/lib/components/Sector2.svelte -->
<script lang="ts">
    import Sector2Item from './Sector2Item.svelte';
    export let meeting: { date: string; fileLink: string }[];




</script>

<section class="py-8">
    <h2 class="text-3xl font-bold mb-4">{heading}</h2>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        {#each meeting.slice(0, 3) as minute}
            <Sector2Item
                date={minute.date}
                fileLink={minute.fileLink}
                isCeo={inferIsCeo(minute)}
            />
        {/each}
    </div>
    {#if !isCeoSection}
    <div class="mt-6 text-center">
        <a href="/business/minutes" class="btn btn-secondary">View All Sector 2</a>
    </div>
    {/if}
</section>
