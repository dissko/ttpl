```svelte
<!-- src/lib/components/Sector2.svelte -->

<script lang="ts">
    import Sector2Item from './Sector2Item.svelte';

    type MeetingItem = {
        date: string;
        fileLink: string;
        title: string;
        subtitle: string;
        description: string;
        image: string;
        link: string;
        is4?: boolean;
        is5?: boolean;
        is6?: boolean;
        collection?: string;
        _path?: string;
        path?: string;
        filePath?: string;
    };

    export let meeting: MeetingItem[] = [];

    // Common function to check the source folder or file link
    const inferSector = (item: MeetingItem, sector: number): boolean => {
        const link = item?.fileLink ?? '';

        // Check explicit sector flag
        const explicit = Boolean(item?.[`is${sector}` as keyof MeetingItem]);

        // Check possible metadata fields
        const paths = [
            item?.collection ?? '',
            item?._path ?? '',
            item?.path ?? '',
            item?.filePath ?? ''
        ].map(value => String(value));

        // Match sector folder or number
        const folderRegex = new RegExp(
            `(?:^|[/\\\\])(?:sector${sector}|${sector})(?:[/\\\\]|$)`,
            'i'
        );

        const pathMatches = paths.some(path => folderRegex.test(path));

        // Match sector number or sector name in fileLink
        const linkRegex = new RegExp(
            `(?:^|/)(?:sector${sector}|${sector})(?:/|$|[?#.])`,
            'i'
        );

        const linkMatches = linkRegex.test(link);

        return explicit || pathMatches || linkMatches;
    };

    // Individual sector detection functions
    const inferIs4 = (item: MeetingItem) => inferSector(item, 4);
    const inferIs5 = (item: MeetingItem) => inferSector(item, 5);
    const inferIs6 = (item: MeetingItem) => inferSector(item, 6);

    // Count items belonging to each sector
    const meetingLength = meeting.length;

    const FourCount = meeting.filter(inferIs4).length;
    const FiveCount = meeting.filter(inferIs5).length;
    const SixCount = meeting.filter(inferIs6).length;

    // Determine majority sector
    const is4Section =
        FourCount > 0 && FourCount >= meetingLength / 2;

    const is5Section =
        FiveCount > 0 && FiveCount >= meetingLength / 2;

    const is6Section =
        SixCount > 0 && SixCount >= meetingLength / 2;

    // Determine heading
    let heading = 'Eat, Drink and Shop';

    if (meetingLength > 0) {
        if (is4Section) {
            heading = 'Auto and Home Services';
        } else if (is5Section) {
            heading = 'Health and Professional Services';
        } else if (is6Section) {
            heading = 'Community and Recreation';
        }
    }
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

    <!-- Single View All link -->
    <div class="mt-6 text-center">
        <a
            href="/business/minutes"
            class="btn btn-secondary"
        >
            View All {heading}
        </a>
    </div>

</section>
```
