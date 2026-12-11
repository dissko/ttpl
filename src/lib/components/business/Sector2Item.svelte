<!-- src/lib/components/Sector2Item.svelte -->
<script lang="ts">
    export let date: string;
    export let fileLink: string;
    export let title: string;
    export let description: string;
    export let image: string;
    export let link: string;
    export let is3: boolean = false; // New prop to differentiate between minutes and agendas
    export let is4: boolean = false; // New prop to differentiate between minutes and CEO report
    export let is5: boolean = false; // New prop to differentiate between minutes and CEO report
    export let is6: boolean = false; // New prop to differentiate between minutes and CEO report
        



    // display Date should be DayOfWeek MMMM DD, YYYY (leave unchanged)
    const displayDate = new Date(date).toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
        timeZone: 'UTC',
    });

    const buttonLabel = is3 ? 'View Sector 3' : (is4 ? 'View Sector 4' : 'View Sector 2');
</script>

<div class="card bg-base-100 shadow-md">
        <figure>
      <img src={image} alt={title} />
    </figure>
    
    <div class="card-body">
        <h3 class="card-title">{title}</h3>
        <p class="text-sm text-gray-600">{description}</p>
        <div class="card-actions justify-end">
            <a href={link} target="_blank" class="btn btn-primary btn-sm">View {title}</a>
        </div>
    </div>
</div>

