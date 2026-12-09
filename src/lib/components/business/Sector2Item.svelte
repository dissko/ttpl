<!-- src/lib/components/Sector2Item.svelte -->
<script lang="ts">
    export let date: string;
    export let fileLink: string;
    export let isAgenda: boolean = false; // New prop to differentiate between minutes and agendas
    export let isCeo: boolean = false; // New prop to differentiate between minutes and CEO report

    // title should be "Sector 3" for agendas, "Sector 4" for CEO reports, otherwise "Sector 2 - MMMM YYYY"
    const dateTitle = new Date(date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

    const title = isAgenda
        ? `Sector 3 - ${dateTitle}`
        : isCeo
        ? `Sector 4 - ${dateTitle}`
        : `Sector 2 - ${dateTitle}`;

    // display Date should be DayOfWeek MMMM DD, YYYY (leave unchanged)
    const displayDate = new Date(date).toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
        timeZone: 'UTC',
    });

    const buttonLabel = isAgenda ? 'View Sector 3' : (isCeo ? 'View Sector 4' : 'View Sector 2');
</script>

<div class="card bg-base-100 shadow-md">
    <div class="card-body">
        <h3 class="card-title">{title}</h3>
        <p class="text-sm text-gray-600">{displayDate}</p>
        <div class="card-actions justify-end">
            <a href={fileLink} target="_blank" class="btn btn-primary btn-sm">{buttonLabel}</a>
        </div>
    </div>
</div>

