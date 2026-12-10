<!-- src/lib/components/Sector2.svelte -->
<script lang="ts">
    import Sector2Item from './Sector2Item.svelte';
    export let meeting: { date: string; fileLink: string; title: string; subtitle: string; description: string; image: string; link: string}[];

    // Infer CEO status from data. Supports an explicit item.isCeo boolean or a fileLink containing 'ceo'.
    // This keeps compatibility if data starts including an isCeo flag.
    const inferIs4 = (item: any) => {
        const link: string = item?.fileLink ?? '';
        const explicit: boolean = Boolean(item?.is4);

        // Check various potential metadata fields for source path or collection
        const collection: string = (item?.collection ?? '').toString();
        const pathA: string = (item?._path ?? '').toString();
        const pathB: string = (item?.path ?? '').toString();
        const pathC: string = (item?.filePath ?? '').toString();
        const fromContentFolder = /content\/(sector4|sector4|4)/i;

        const pathMatches =
            fromContentFolder.test(collection) ||
            fromContentFolder.test(pathA) ||
            fromContentFolder.test(pathB) ||
            fromContentFolder.test(pathC);

        const linkMatches = /(^|\/)4(\b|\/|\.)/i.test(link);

        return explicit || pathMatches || linkMatches;
    };

    // Determine if this section is CEO reports (majority or all items inferred as CEO)
    const FourCount = meeting?.filter(inferIs4).length ?? 0;
    const is4Section = FourCount > 0 && FourCount >= (meeting?.length ?? 0) / 2;

    const heading = is4Section ? 'sector 4' : 'sector 2';


</script>

<section class="py-8">
    <h2 class="text-3xl font-bold mb-4">{heading}</h2>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        {#each meeting.slice(0, 3) as minute}
            <Sector2Item
                date={minute.date}
                fileLink={minute.fileLink}
                
                title: {minute.title}
                
                description: {minute.description}
                image: {minute.image}
                link: {minute.link}
                
                is4={inferIs4(minute)}
            />
        {/each}
    </div>
    {#if !is4Section}
    <div class="mt-6 text-center">
        <a href="/business/minutes" class="btn btn-secondary">View All Sector 2</a>
    </div>
    {/if}
</section>
