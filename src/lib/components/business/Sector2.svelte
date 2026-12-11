<!-- src/lib/components/Sector2.svelte -->
<script lang="ts">
    import Sector2Item from './Sector2Item.svelte';
    export let meeting: { date: string; fileLink: string; title: string; subtitle: string; description: string; image: string; link: string}[];

    // Infer CEO status from data. Supports an explicit item.isCeo boolean or a fileLink containing 'ceo'.
    // This keeps compatibility if data starts including an isCeo flag.
    const inferIs4 = (item: any) => {
        const link: string = item?.fileLink ?? '';
        const explicit: boolean = Boolean(item?.is4);
    const inferIs5 = (item: any) => {
        const link: string = item?.fileLink ?? '';
        const explicit: boolean = Boolean(item?.is5);
    const inferIs6 = (item: any) => {
        const link: string = item?.fileLink ?? '';
        const explicit: boolean = Boolean(item?.is6);

        // Check various potential metadata fields for source path or collection
        const collection: string = (item?.collection ?? '').toString();
        const pathA: string = (item?._path ?? '').toString();
        const pathB: string = (item?.path ?? '').toString();
        const pathC: string = (item?.filePath ?? '').toString();
        const pathD: string = (item?.filePath ?? '').toString();
        const pathE: string = (item?.filePath ?? '').toString();


        const fromContentFolder = /content\/(sector4|sector4|4)/i;

        const fromContentFolder2 = /content\/(sector5|sector5|5)/i;
        
        const fromContentFolder3 = /content\/(sector6|sector6|6)/i;

        const pathMatches =
            fromContentFolder.test(collection) ||
            fromContentFolder.test(pathA) ||
            fromContentFolder.test(pathB) ||
            fromContentFolder.test(pathC) ||
            fromContentFolder.test(pathD) ||
            fromContentFolder.test(pathE);
        const pathMatches2 =
            fromContentFolder2.test(collection) ||
            fromContentFolder2.test(pathA) ||
            fromContentFolder2.test(pathB) ||
            fromContentFolder2.test(pathC) ||
            fromContentFolder2.test(pathD) ||
            fromContentFolder2.test(pathE);
        const pathMatches3 =
            fromContentFolder3.test(collection) ||
            fromContentFolder3.test(pathA) ||
            fromContentFolder3.test(pathB) ||
            fromContentFolder3.test(pathC) ||
            fromContentFolder3.test(pathD) ||
            fromContentFolder3.test(pathE);
        const linkMatches = /(^|\/)4(\b|\/|\.)/i.test(link);
        const linkMatches2 = /(^|\/)5(\b|\/|\.)/i.test(link);
        const linkMatches3 = /(^|\/)6(\b|\/|\.)/i.test(link);
        return explicit || pathMatches || linkMatches;
        return explicit || pathMatches2 || linkMatches2;
        return explicit || pathMatches3 || linkMatches3;

    };

    // Determine if this section is CEO reports (majority or all items inferred as CEO)
    const FourCount = meeting?.filter(inferIs4).length ?? 0;
    const is4Section = FourCount > 0 && FourCount >= (meeting?.length ?? 0) / 2;

    const heading = is4Section ? 'Auto and Home Services' : 'Eat, Drink and Shop';
    const FiveCount = meeting?.filter(inferIs5).length ?? 0;
    const is5Section = FiveCount > 0 && FiveCount >= (meeting?.length ?? 0) / 2;

    const heading = is5Section ? 'Health and Professional Services' : 'Eat, Drink and Shop';
    const SixCount = meeting?.filter(inferIs6).length ?? 0;
    const is6Section = SixCount > 0 && SixCount >= (meeting?.length ?? 0) / 2;

    const heading = is6Section ? 'Community and Recreation' : 'Eat, Drink and Shop';

</script>

<section class="py-8">
    <h2 class="text-3xl font-bold mb-4">{heading}</h2>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        {#each meeting.slice(0, 3) as minute}
            <Sector2Item
                date={minute.date}
                fileLink={minute.fileLink}
                title={minute.title}
                description={minute.description}
                image={minute.image}
                link={minute.link}
                is4={inferIs4(minute)}
                is5={inferIs5(minute)}
                is6={inferIs6(minute)}
            />
        {/each}
    </div>
    {#if !is4Section}
    <div class="mt-6 text-center">
        <a href="/business/minutes" class="btn btn-secondary">View All Eat, Drink and Shop</a>
    </div>
    {/if}
    {#if !is5Section}
    <div class="mt-6 text-center">
        <a href="/business/minutes" class="btn btn-secondary">Farms and Agriculture </a>
    </div>
    {/if}
    {#if !is6Section}
    <div class="mt-6 text-center">
        <a href="/business/minutes" class="btn btn-secondary">View All Eat, Drink and Shop</a>
    </div>
    {/if}

    
</section>
