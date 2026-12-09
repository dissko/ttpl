<script lang="ts">
	import PageHeader from '$lib/components/PageHeader.svelte';
	import BoardMembers from '$lib/components/board/BoardMembers.svelte';
	import LibraryPolicies from '$lib/components/board/LibraryPolicies.svelte';
	import MeetingMinutes from '$lib/components/board/MeetingMinutes.svelte';
	import MeetingAgendas from '$lib/components/board/MeetingAgendas.svelte';
    import CeoReports from '$lib/components/board/CeoReports.svelte';

	import SvelteSeo from 'svelte-seo';

	export let data: {
		boardMembers: {
			name: string;
			role: string;
			order: number;
		}[];
		policies: {
			name: string;
			pdf: string;
		}[];
		meetingMinutes: {
			date: string;
			fileLink: string;
		}[];
		meetingAgendas: {
			date: string;
			fileLink: string;
        }[];
        ceoReports: {
            date: string;
            fileLink: string;
		}[];
	};

	const { boardMembers, policies, meetingMinutes, meetingAgendas, ceoReports } = data;
</script>

<SvelteSeo
	title="Local Businesses- Tyendinaga Township Public Library"
	description="See some local businesses from different sectors."
	canonical="https://ttpl.ca/board"
	keywords="tyendinaga, shannonville, belleville, ontario, library, books, events, community, resources"
/>

<PageHeader
	title="Library Businesses"
	subtitle="See some local businesses from different sectors."
	
/>

<main class="bg-base-100">
	<div class="container mx-auto px-4 py-8">
		<MeetingMinutes meeting={meetingMinutes} />
        <MeetingAgendas meeting={meetingAgendas} />
        <CeoReports reports={ceoReports} />
	</div>
</main>




